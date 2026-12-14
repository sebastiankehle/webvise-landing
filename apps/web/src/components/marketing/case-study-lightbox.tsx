"use client";

import { XIcon, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLayoutEffect, useRef, useState } from "react";
import { marketingSurfaceClassName } from "@/components/marketing/section-wrapper";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface CaseStudyLightboxProps {
	alt: string;
	onOpenChange: (open: boolean) => void;
	open: boolean;
	src: string;
}

const imageDimensions: Record<string, { height: number; width: number }> = {
	"/images/case-studies/hyyve/fullpage-v2.webp": { height: 8391, width: 1512 },
	"/images/case-studies/hyyve/fullpage-de-v2.webp": {
		height: 8626,
		width: 1512,
	},
	"/images/case-studies/vellkeep/site.webp": { height: 1152, width: 2268 },
	"/images/case-studies/vellkeep/decision.webp": { height: 1152, width: 2268 },
	"/images/case-studies/vellkeep/connectors.webp": {
		height: 1152,
		width: 2268,
	},
	"/images/case-studies/keel/fullpage-v2.webp": { height: 10_738, width: 1440 },
	"/images/case-studies/morrow/fullpage-v5.webp": { height: 3388, width: 1440 },
	"/images/case-studies/morrow/inbox-v5.webp": { height: 1152, width: 2268 },
	"/images/case-studies/morrow/review-v5.webp": { height: 1050, width: 2067 },
	"/images/case-studies/morrow/activity-v5.webp": { height: 1350, width: 2160 },
	"/images/case-studies/mp-bau-construction/fullpage.webp": {
		height: 10_030,
		width: 1512,
	},
	"/images/case-studies/ohyp-fintech/fullpage-v3.webp": {
		height: 4096,
		width: 1512,
	},
	"/images/case-studies/old-world-labs/fullpage.webp": {
		height: 3575,
		width: 1512,
	},
	"/images/case-studies/rautenberg-pitch-engine/fullpage.webp": {
		height: 1774,
		width: 3024,
	},
	"/images/case-studies/relay/fullpage-v2.webp": { height: 7393, width: 1440 },
	"/images/case-studies/von-platen-coaching/fullpage-v2.webp": {
		height: 9832,
		width: 1440,
	},
	"/images/case-studies/webvise/fullpage-de-v15.webp": {
		height: 16_200,
		width: 1680,
	},
	"/images/case-studies/webvise/fullpage-en-v15.webp": {
		height: 16_200,
		width: 1712,
	},
	// Screencurve's app views, 1800 × 914 CSS at 2880 px wide, both locales
	...Object.fromEntries(
		["ask-the-film", "image-camera", "hero", "formatbibel"].flatMap((name) =>
			["", "-de"].map((suffix) => [
				`/images/case-studies/screencurve/${name}${suffix}.webp`,
				{ height: 1462, width: 2880 },
			])
		)
	),
};

export default function CaseStudyLightbox({
	open,
	onOpenChange,
	src,
	alt,
}: CaseStudyLightboxProps) {
	const t = useTranslations("caseStudies");
	const [zoomed, setZoomed] = useState(false);
	const panel = useRef<HTMLDivElement>(null);
	useLayoutEffect(() => {
		const el = panel.current;
		if (!el) {
			return;
		}
		el.scrollLeft = zoomed ? (el.scrollWidth - el.clientWidth) / 2 : 0;
		el.scrollTop = 0;
	}, [zoomed]);
	const preview = src.startsWith("/images/case-studies/preview/");
	const dimensions = preview
		? { height: 900, width: 1600 }
		: (imageDimensions[src.split("?")[0]] ?? {
				height: 768,
				width: 1512,
			});
	// A wide screen opens large enough to read; a long page keeps its column
	const landscape = dimensions.width > dimensions.height;

	return (
		<Dialog
			onOpenChange={(value) => {
				if (!value) {
					setZoomed(false);
				}
				onOpenChange(value);
			}}
			open={open}
		>
			<DialogPortal>
				<DialogOverlay
					className={`${marketingSurfaceClassName("inverted")} bg-background/90 backdrop-blur-sm`}
				/>
				<DialogContent
					className={cn(
						"data-open:zoom-in-97 data-closed:zoom-out-97 fixed inset-0 mx-auto translate-x-0 translate-y-0 overflow-y-auto overscroll-contain bg-transparent p-0 ring-0 max-lg:inset-0 max-lg:max-w-none max-lg:grid-cols-1 max-lg:grid-rows-1 max-lg:overflow-hidden lg:inset-6",
						landscape
							? "max-w-[1400px] lg:max-w-[min(1400px,calc(100vw-3rem))]"
							: "max-w-3xl lg:max-w-3xl",
						preview &&
							"lg:inset-0 lg:max-w-none lg:grid-cols-1 lg:grid-rows-1 lg:overflow-hidden"
					)}
					showCloseButton={false}
				>
					<DialogTitle className="sr-only">{alt}</DialogTitle>
					<button
						aria-label={zoomed ? t("zoomOut") : t("expandImage")}
						aria-pressed={zoomed}
						className={cn(
							marketingSurfaceClassName("inverted"),
							"absolute top-3 right-[4.5rem] z-[60] grid size-11 place-items-center border border-border bg-card/90 text-foreground focus-visible:ring-2",
							!preview && "lg:hidden"
						)}
						onClick={() => setZoomed(!zoomed)}
						type="button"
					>
						{zoomed ? (
							<ZoomOut aria-hidden className="size-5" />
						) : (
							<ZoomIn aria-hidden className="size-5" />
						)}
					</button>
					<div
						className={
							preview
								? "mt-16 min-h-0 overflow-auto overscroll-contain"
								: "max-lg:mt-16 max-lg:min-h-0 max-lg:overflow-auto max-lg:overscroll-contain lg:contents"
						}
						ref={panel}
					>
						<div
							className={cn(
								"flex min-h-full",
								zoomed && "max-lg:w-[max(200%,60rem)]",
								preview && zoomed && "lg:w-[max(150%,1512px)]"
							)}
						>
							<Image
								alt={alt}
								className={cn(
									"m-auto h-auto w-full",
									landscape &&
										!zoomed &&
										"max-lg:max-h-[calc(100dvh-4rem)] max-lg:object-contain",
									preview &&
										!zoomed &&
										"lg:max-h-[calc(100dvh-4rem)] lg:max-w-[1448px] lg:object-contain"
								)}
								height={dimensions.height}
								loading="eager"
								quality={100}
								sizes={
									landscape
										? "(max-width: 1400px) 100vw, 1400px"
										: "(max-width: 768px) 100vw, 768px"
								}
								src={src}
								unoptimized
								width={dimensions.width}
							/>
						</div>
					</div>
				</DialogContent>
				<DialogClose
					render={
						<button
							className={`${marketingSurfaceClassName("inverted")} fixed top-3 right-4 z-[60] flex size-11 items-center justify-center border border-border bg-card/80 text-foreground/80 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 lg:right-3 lg:size-10`}
							type="button"
						/>
					}
				>
					<XIcon className="size-5" />
					<span className="sr-only">{t("closeLightbox")}</span>
				</DialogClose>
			</DialogPortal>
		</Dialog>
	);
}
