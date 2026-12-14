"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { CaseStudyImageAction } from "@/components/marketing/case-study-image-action";

interface CaseStudyHeroImageProps {
	alt: string;
	fullPageImage?: string;
	src: string;
}

export default function CaseStudyHeroImage({
	src,
	fullPageImage,
	alt,
}: CaseStudyHeroImageProps) {
	const t = useTranslations("caseStudies");
	const clickable = !!fullPageImage;

	return (
		<CaseStudyImageAction
			alt={alt}
			className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:aspect-[1512/768] ${clickable ? "cursor-zoom-in" : "cursor-default"}`}
			label={clickable ? t("expandImage") : undefined}
			src={fullPageImage}
		>
			<Image
				alt={alt}
				className="object-cover object-left-top"
				fill
				preload
				quality={90}
				sizes="(max-width: 1320px) 100vw, 1272px"
				src={src}
			/>
		</CaseStudyImageAction>
	);
}
