"use client";

import { XIcon, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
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
	"/images/case-studies/vellkeep/site.webp": { height: 1152, width: 2268 },
	"/images/case-studies/vellkeep/decision.webp": { height: 1152, width: 2268 },
	"/images/case-studies/vellkeep/connectors.webp": {
		height: 1152,
		width: 2268,
	},
	"/images/case-studies/keel/fullpage-v2.webp": { height: 10_738, width: 1440 },
	"/images/case-studies/morrow/fullpage-v3.webp": {
		height: 10_182,
		width: 1440,
	},
	"/images/case-studies/mp-bau-construction/fullpage.webp": {
		height: 10_030,
		width: 1512,
	},
	"/images/case-studies/ohyp-fintech/fullpage-v2.webp": {
		height: 4423,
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
	"/images/case-studies/von-platen-coaching/fullpage.webp": {
		height: 9823,
		width: 1440,
	},
	"/images/case-studies/webvise/fullpage-v2.webp": {
		height: 15_448,
		width: 1440,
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
	const [zoom, setZoom] = useState(false);
	const preview = src.startsWith("/images/case-studies/preview/");
	const dimensions = imageDimensions[src.split("?")[0]] ?? {
		height: preview ? 1700 : 7150,
		width: 3024,
	};
	// A wide screen opens large enough to read; a long page keeps its column
	const landscape = dimensions.width > dimensions.height;

	return (
		<Dialog
			onOpenChange={(next) => {
				if (!next) {
					setZoom(false);
				}
				onOpenChange(next);
			}}
			open={open}
		>
			<DialogPortal>
				<DialogOverlay
					className={`${marketingSurfaceClassName("inverted")} bg-background/90 backdrop-blur-sm`}
				/>
				<DialogContent
					className={cn(
						"data-open:zoom-in-97 data-closed:zoom-out-97 fixed inset-0 mx-auto translate-x-0 translate-y-0 overflow-y-auto overscroll-contain bg-transparent p-0 ring-0 sm:inset-6",
						landscape
							? "max-w-[1400px] sm:max-w-[min(1400px,calc(100vw-3rem))]"
							: "max-w-3xl sm:max-w-3xl",
						preview && "grid-cols-1 grid-rows-1 overflow-hidden"
					)}
					showCloseButton={false}
				>
					<DialogTitle className="sr-only">{alt}</DialogTitle>
					{preview && (
						<button
							aria-label={t("expandImage")}
							aria-pressed={zoom}
							className={`${marketingSurfaceClassName("inverted")} absolute top-4 right-16 z-[60] grid size-11 cursor-pointer place-items-center border border-border bg-card/90 text-foreground focus-visible:ring-2 sm:top-3 sm:right-14`}
							onClick={() => setZoom(!zoom)}
							type="button"
						>
							{zoom ? (
								<ZoomOut className="size-5" />
							) : (
								<ZoomIn className="size-5" />
							)}
						</button>
					)}
					<div
						className={
							preview ? "min-h-0 overflow-auto overscroll-contain" : "contents"
						}
						ref={(panel) => {
							if (panel && zoom) {
								panel.scrollLeft = (panel.scrollWidth - panel.clientWidth) / 2;
								panel.scrollTop = (panel.scrollHeight - panel.clientHeight) / 2;
							}
						}}
					>
						<div
							className={cn(
								"flex min-h-full",
								zoom && "min-w-[max(1512px,150%)]"
							)}
						>
							<Image
								alt={alt}
								className="m-auto h-auto w-full"
								height={dimensions.height}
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
							className={`${marketingSurfaceClassName("inverted")} fixed top-4 right-4 z-[60] flex size-10 items-center justify-center border border-border bg-card/80 text-foreground/80 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 sm:top-3 sm:right-3`}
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
