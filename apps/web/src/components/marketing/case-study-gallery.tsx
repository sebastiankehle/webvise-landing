import Image from "next/image";
import { useTranslations } from "next-intl";
import { CaseStudyImageAction } from "@/components/marketing/case-study-image-action";
import { cn } from "@/lib/utils";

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

	const items = images.slice(0, 3);
	const sizes =
		items.length === 2
			? "(max-width: 768px) 100vw, (max-width: 1320px) 50vw, 648px"
			: "(max-width: 768px) 100vw, (max-width: 1320px) 33vw, 420px";

	return (
		<div
			className={cn(
				"grid gap-6",
				items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
			)}
		>
			{items.map((src, i) => {
				const preview = src.startsWith("/images/case-studies/preview/");
				return (
					<figure className="m-0" key={src}>
						<CaseStudyImageAction
							alt={alts?.[i] ?? alt}
							className={cn(
								preview ? "aspect-video" : "aspect-[1512/768]",
								"group relative block w-full cursor-zoom-in overflow-hidden rounded-[10px] bg-card outline-none ring-1 ring-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
							)}
							label={`${t("expandImage")}: ${alts?.[i] ?? `${alt} - screenshot ${i + 1}`}`}
							src={src}
						>
							<Image
								alt={alts?.[i] ?? `${alt} - screenshot ${i + 1}`}
								className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
								decoding="async"
								fill
								loading="lazy"
								quality={95}
								sizes={sizes}
								src={src}
								unoptimized={preview}
							/>
						</CaseStudyImageAction>
						{labels?.[i] && (
							<figcaption className="mt-2.5 text-muted-foreground text-sm">
								{labels[i]}
							</figcaption>
						)}
					</figure>
				);
			})}
		</div>
	);
}
