import type { ReactNode } from "react";
import CaseStudyGallery from "@/components/marketing/case-study-gallery";
import { H2, H3 } from "@/components/ui/typography";
import type { CaseStudy } from "@/data/case-studies";

const groupSize = 6;

export default function CaseStudyFeatures({
	german,
	groups,
}: {
	german: boolean;
	groups: NonNullable<CaseStudy["features"]>;
}) {
	const rows: ReactNode[] = [];
	for (let start = 0; start < groups.length; start += groupSize) {
		const block = groups.slice(start, start + groupSize);
		const screenshots = block.flatMap((group) => group.screenshot ?? []);
		rows.push(
			<div
				className="grid grid-cols-1 gap-9 md:gap-12"
				key={block[0]?.title ?? ""}
			>
				<ol
					className="grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10"
					start={start + 1}
				>
					{block.map(({ title, items }, index) => (
						<li
							className="min-w-0 border-foreground/15 border-t pt-5"
							key={title}
						>
							<H3 className="flex items-baseline gap-3 hyphens-auto text-balance [overflow-wrap:anywhere]">
								<span
									aria-hidden
									className="text-muted-foreground text-sm tabular-nums"
								>
									{String(start + index + 1).padStart(2, "0")}
								</span>
								{title}
							</H3>
							<ul className="mt-3 flex list-disc flex-col gap-2 text-pretty ps-5 text-base text-foreground/85 leading-relaxed marker:text-brand">
								{items.map((item) => (
									<li className="ps-1 [overflow-wrap:anywhere]" key={item}>
										{item}
									</li>
								))}
							</ul>
						</li>
					))}
				</ol>
				{screenshots.length > 0 && (
					<CaseStudyGallery
						alt={block[0]?.title ?? ""}
						alts={screenshots.map((image) => image.alt)}
						images={screenshots.map((image) => image.src)}
						labels={screenshots.map((image) => image.label)}
						show={screenshots.map((_, index) => index)}
					/>
				)}
			</div>
		);
	}
	return (
		<>
			<H2>
				{groups.length} {german ? "Funktionsbereiche" : "feature areas"}
			</H2>
			<div className="mt-8 grid gap-9 md:gap-12 lg:mt-10" id="feature-cards">
				{rows}
			</div>
		</>
	);
}
