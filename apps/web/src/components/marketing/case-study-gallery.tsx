import Image from "next/image";
import { useTranslations } from "next-intl";
import { CaseStudyImageAction } from "@/components/marketing/case-study-image-action";

interface CaseStudyGalleryProps {
	alt: string;
	/** Alt texts in the order of `images`; `alt` covers the rest. */
	alts?: string[];
	images?: string[];
	/** Which view each picture shows, set under it. */
	labels?: string[];
}

export default function CaseStudyGallery({
	images,
	alt,
	alts,
	labels,
}: CaseStudyGalleryProps) {
	const t = useTranslations("caseStudies");

	if (!images || images.length === 0) {
		return null;
	}

	const featured = images.length === 3;

	return (
		<div
			className={
				featured
					? "grid gap-6 md:grid-cols-[2.16fr_1fr]"
					: "grid gap-6 md:grid-cols-2"
			}
		>
			{images.map((src, i) => (
				<figure
					className={featured && i === 0 ? "m-0 md:row-span-2" : "m-0"}
					key={src}
				>
					<CaseStudyImageAction
						alt={alts?.[i] ?? alt}
						className="group relative aspect-video w-full cursor-zoom-in overflow-hidden rounded-[10px] bg-card outline-none ring-1 ring-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
						label={`${t("expandImage")}: ${alts?.[i] ?? `${alt} - screenshot ${i + 1}`}`}
						src={src}
					>
						<Image
							alt={alts?.[i] ?? `${alt} - screenshot ${i + 1}`}
							className="object-contain"
							decoding="async"
							fill
							loading="lazy"
							quality={95}
							sizes={
								featured && i > 0
									? "(max-width: 767px) 100vw, (max-width: 1320px) 32vw, 396px"
									: "(max-width: 767px) 100vw, (max-width: 1320px) 68vw, 860px"
							}
							src={src}
						/>
					</CaseStudyImageAction>
					{labels?.[i] && (
						<figcaption className="mt-2.5 text-pretty text-base text-foreground/80">
							{labels[i]}
						</figcaption>
					)}
				</figure>
			))}
		</div>
	);
}
