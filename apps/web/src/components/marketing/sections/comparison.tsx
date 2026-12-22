import { getTranslations } from "next-intl/server";

import { MarketingTag } from "@/components/marketing/marketing-tag";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { Caption, H3, Muted } from "@/components/ui/typography";

const options = [
	{ key: "webvise", highlight: true },
	{ key: "inhouse", highlight: false },
	{ key: "agency", highlight: false },
];

const attrKeys = ["time", "cost", "ownership", "risk"];

export default async function Comparison() {
	const t = await getTranslations("comparison");

	return (
		<SectionWrapper id="comparison" surface="alternate">
			<SectionHeading
				description={t("subtitle")}
				title={t.rich("title", {
					brand: (chunks) => (
						<span className="text-brand-readable">{chunks}</span>
					),
				})}
			/>
			<StaggerChildren className="swipe-row mt-10 grid items-stretch gap-5 md:mt-14 md:grid-cols-3 md:grid-rows-[auto_repeat(4,auto)]">
				{options.map(({ key, highlight }) => (
					// The three cards share their rows, so each question reads across
					<div
						className="surface-card relative p-6 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 md:px-7"
						key={key}
					>
						<div className="mb-6">
							<div className="flex flex-wrap items-center gap-3">
								<H3 className="text-xl leading-snug">
									{t(`options.${key}.name`)}
								</H3>
								{highlight && (
									<MarketingTag variant="brand">
										{t(`options.${key}.badge`)}
									</MarketingTag>
								)}
							</div>
							<Muted className="mt-3">{t(`options.${key}.description`)}</Muted>
						</div>
						<ul className="md:row-span-4 md:grid md:grid-rows-subgrid">
							{attrKeys.map((attr) => (
								<li
									className="border-border/60 border-t py-3.5 last:pb-0"
									key={attr}
								>
									<Caption>{t(`attrs.${attr}`)}</Caption>
									<p
										className={`mt-1 text-sm leading-normal ${
											highlight
												? "font-medium text-foreground"
												: "text-muted-foreground"
										}`}
									>
										{t(`options.${key}.${attr}`)}
									</p>
								</li>
							))}
						</ul>
					</div>
				))}
			</StaggerChildren>
		</SectionWrapper>
	);
}
