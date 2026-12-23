import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import windowStyles from "@/components/campaign/hero-art.module.css";
import {
	GridContainer,
	marketingSurfaceClassName,
	type SectionSurface,
} from "@/components/marketing/section-wrapper";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";
import styles from "./opening.module.css";

export interface Screen {
	alt: string;
	src: string;
}

/** A band in one colour of its own, the same in both themes, or on the site's
 * neutral `surface` without one. */
export function ColourBand({
	children,
	className,
	ground,
	id,
	surface = "alternate",
}: {
	children: ReactNode;
	className?: string;
	ground?: string;
	id: string;
	surface?: SectionSurface;
}) {
	return (
		<section
			className={cn(
				ground ? styles.band : marketingSurfaceClassName(surface),
				"relative overflow-hidden",
				className
			)}
			id={id}
			style={{ "--ground": ground } as CSSProperties}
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
						? `(min-width: 1322px) ${gridSize(560)}, (min-width: 1024px) 44vw, 84vw`
						: `(min-width: 1322px) ${gridSize(437)}, (min-width: 1024px) 34vw, 66vw`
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
 * a picture, both inside the grid. */
export default function Opening({
	children,
	picture,
	surface,
}: {
	children: ReactNode;
	picture: ReactNode;
	surface?: SectionSurface;
}) {
	return (
		<ColourBand id="opening" surface={surface}>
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
