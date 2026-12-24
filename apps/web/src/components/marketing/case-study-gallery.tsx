import Image from "next/image";
import { useTranslations } from "next-intl";
import { CaseStudyImageAction } from "@/components/marketing/case-study-image-action";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";

interface CaseStudyGalleryProps {
	alt: string;
	/** Alt texts in the order of `images`; `alt` covers the rest. */
	alts?: string[];
	images?: string[];
	/** Which view each picture shows, set under it. */
	labels?: string[];
	/** The pictures to show, by their place in `images`. */
	show: number[];
}

export default function CaseStudyGallery({
	images,
	alt,
	alts,
	labels,
	show,
}: CaseStudyGalleryProps) {
	const t = useTranslations("caseStudies");

	const pictures = show.flatMap((index) => {
		const src = images?.[index];
		return src ? [{ index, src }] : [];
	});
	if (pictures.length === 0) {
		return null;
	}

	// Two to a row; the first of an odd number runs the full width
	const leads = pictures.length % 2 === 1;

	return (
		<div className="grid gap-x-5 gap-y-8 md:grid-cols-2">
			{pictures.map(({ index, src }, place) => {
				const preview = src.startsWith("/images/case-studies/preview/");
				const wide = leads && place === 0;
				const label = alts?.[index] ?? `${alt} - screenshot ${index + 1}`;
				return (
					<figure className={cn("m-0", wide && "md:col-span-2")} key={src}>
						<CaseStudyImageAction
							alt={alts?.[index] ?? alt}
							className={cn(
								"group relative aspect-page w-full cursor-zoom-in overflow-hidden rounded-[14px] bg-card outline-none ring-1 ring-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background",
								preview ? "aspect-video" : wide && "md:aspect-[2/1]"
							)}
							label={`${t("expandImage")}: ${label}`}
							src={src}
						>
							<Image
								alt={label}
								className={
									preview ? "object-contain" : "object-cover object-top"
								}
								decoding="async"
								fill
								loading={
									preview && wide && pictures.length === 3 ? "eager" : "lazy"
								}
								quality={90}
								sizes={
									wide
										? `(max-width: 1320px) 100vw, ${gridSize(1272)}`
										: `(max-width: 767px) 100vw, (max-width: 1320px) 50vw, ${gridSize(626)}`
								}
								src={src}
								unoptimized={preview}
							/>
						</CaseStudyImageAction>
						{labels?.[index] && (
							<figcaption className="mt-3 text-pretty text-muted-foreground text-sm leading-5">
								{labels[index]}
							</figcaption>
						)}
					</figure>
				);
			})}
		</div>
	);
}
