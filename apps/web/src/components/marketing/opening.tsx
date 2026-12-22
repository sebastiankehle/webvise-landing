import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import windowStyles from "@/components/campaign/hero-art.module.css";
import {
	GridContainer,
	marketingSurfaceClassName,
	type SectionSurface,
} from "@/components/marketing/section-wrapper";
import type { World } from "@/components/marketing/worlds";
import { cn } from "@/lib/utils";
import styles from "./opening.module.css";

export interface Screen {
	alt: string;
	src: string;
}

/** A band in one colour of its own, the same in both themes, or on the site's
 * neutral `surface` where the world has none. */
export function ColourBand({
	children,
	className,
	id,
	surface = "alternate",
	world,
}: {
	children: ReactNode;
	className?: string;
	id: string;
	surface?: SectionSurface;
	world: World;
}) {
	return (
		<section
			className={cn(
				world.ground ? styles.band : marketingSurfaceClassName(surface),
				"relative overflow-hidden",
				className
			)}
			data-ink={world.ink}
			id={id}
			style={{ "--ground": world.ground } as CSSProperties}
		>
			{children}
		</section>
	);
}

/** One screen as an open window. The main one of a stack comes first. */
export function WindowScreen({
	alt,
	main = false,
	src,
}: Screen & { main?: boolean }) {
	return (
		<>
			<span aria-hidden="true" className={windowStyles.bar}>
				<i />
				<i />
				<i />
			</span>
			<Image
				alt={alt}
				height={900}
				loading={main ? undefined : "eager"}
				preload={main}
				quality={main ? 90 : undefined}
				sizes={
					main
						? "(max-width: 1023px) 84vw, 800px"
						: "(max-width: 1023px) 66vw, 620px"
				}
				src={src}
				width={1440}
			/>
		</>
	);
}

/** What the main window needs to take its place in the stack. */
export const mainWindow = cn(windowStyles.window, styles.main);

/** Real screens stacked like open windows, for the picture of an opening.
 * `children` is the main window, which some pages make a link or a button. */
export function WindowStack({
	children,
	screens,
}: {
	children: ReactNode;
	/** The windows behind and before the main one. */
	screens: (Screen | undefined)[];
}) {
	return (
		<div className={styles.art}>
			{screens.map(
				(screen, index) =>
					screen && (
						<div
							className={cn(
								windowStyles.window,
								index === 0 ? styles.back : styles.front
							)}
							key={screen.src}
						>
							<WindowScreen {...screen} />
						</div>
					)
			)}
			{children}
		</div>
	);
}

/** The first screen of a project, service or industry page: the words beside
 * a picture that runs to the window's edge, on one colour. */
export default function Opening({
	children,
	picture,
	surface,
	world,
}: {
	children: ReactNode;
	picture: ReactNode;
	surface?: SectionSurface;
	world: World;
}) {
	return (
		<ColourBand id="opening" surface={surface} world={world}>
			<GridContainer className="lg:flex lg:min-h-[clamp(34rem,calc(100svh-9rem),46rem)] lg:items-center">
				{/* CSS-only entrance: the first screen never waits for script */}
				<div className="stagger-visible pt-12 pb-4 md:pt-16 lg:w-[44%] lg:py-16">
					{children}
				</div>
			</GridContainer>
			{picture}
		</ColourBand>
	);
}
