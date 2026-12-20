import Image from "next/image";
import {
	attribution,
	type CampaignProps,
	campaignMetadata,
	selection,
} from "@/components/campaign/campaign";
import {
	CampaignChart,
	HeadlineGraphic,
} from "@/components/campaign/campaign-chart";
import { CampaignCollage } from "@/components/campaign/launch-demo";
import { campaignFor } from "@/components/campaign/offers";
import { Evidence, Examples, Founder } from "@/components/campaign/proof";
import { RequestButton, RequestForm } from "@/components/campaign/request-form";
import { ConsentBanner } from "@/components/marketing/consent-banner";
import { GridContainer } from "@/components/marketing/section-wrapper";
import { H2, H3 } from "@/components/ui/typography";

export async function generateMetadata({ params }: CampaignProps) {
	const { locale, offer } = await selection(params);
	const t = campaignFor(locale, offer);
	return campaignMetadata(offer, locale, `${t.title} ${t.detail}`, t.summary);
}

export default async function Landing({ params, searchParams }: CampaignProps) {
	const { locale, offer } = await selection(params);
	const query = attribution(await searchParams);
	const t = campaignFor(locale, offer, query.utm_content);
	const calendar = t.targeted && offer === "automate";
	return (
		<div className="group/funnel">
			<section
				className="mx-auto grid max-w-[1232px] items-center gap-y-4 px-6 pt-5 pb-10 md:grid-cols-[1.14fr_1fr] md:gap-x-7 md:px-8 md:py-14 lg:gap-x-10 lg:px-12 lg:py-[clamp(4rem,7vw,7.5rem)] [@media(max-height:610px)]:pt-1 [@media(max-height:740px)]:gap-y-2 [@media(max-height:780px)]:pt-3"
				id="concept"
			>
				<div className="@container mx-auto w-full min-w-0 max-w-[600px]">
					<div className="mb-4 flex @max-[20.5rem]:hidden w-fit items-center gap-2 text-base text-muted-foreground [@media(max-height:820px)]:hidden">
						<Image
							alt=""
							className="size-7 shrink-0 rounded-full object-cover"
							height={32}
							src="/images/founder.jpeg"
							width={32}
						/>
						Sebastian Kehle · {t.specialty}
					</div>
					<h1 className="font-display text-[clamp(1.625rem,9.3cqi,3.3rem)] text-foreground leading-[1.04] tracking-[-0.045em]">
						<span className="block">
							{offer === "launch" && <HeadlineGraphic offer={offer} />}
							{t.title}
						</span>{" "}
						<span className="block">
							{offer !== "launch" && <HeadlineGraphic offer={offer} />}
							{t.detail}
						</span>
					</h1>
					<p className="my-4 max-w-[49ch] text-pretty @min-[30rem]:text-lg text-base text-foreground/80 leading-normal md:my-6 md:leading-relaxed [@media(max-height:700px)]:leading-snug [@media(max-height:780px)]:leading-normal [@media(max-height:820px)]:my-2.5">
						{t.pitch}
					</p>
					<RequestForm
						benefit={t.benefit}
						inline
						locale={locale}
						offer={offer}
						query={query}
						title={t.cta}
					/>
					<ConsentBanner inline />
				</div>
				<CampaignCollage locale={locale} offer={offer} targeted={t.targeted} />
			</section>
			<GridContainer className="max-w-[1232px] md:px-12">
				<CampaignChart calendar={calendar} locale={locale} offer={offer} />
				{offer === "launch" && <Evidence locale={locale} />}
				<section
					className="grid items-start gap-8 border-grid-line-strong border-t pt-12 pb-8 md:pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
					id="process"
				>
					<div>
						<H2 className="max-w-[19ch] text-balance tracking-[-.035em]">
							{t.process}
						</H2>
						<p className="mt-3 max-w-[62ch] text-pretty text-foreground/80 leading-relaxed">
							{t.intro}
						</p>
					</div>
					<ol className="grid gap-5 md:gap-6">
						{t.headings.map((name, i) => (
							<li
								className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1.5 border-grid-line-strong border-t pt-5 first:border-0 first:pt-0"
								key={name}
							>
								<span
									aria-hidden
									className="row-span-2 grid size-8 place-items-center rounded-full bg-brand-surface font-medium text-base text-foreground"
								>
									{i + 1}
								</span>
								<H3 className="text-balance pt-1 text-lg leading-tight">
									{name}
								</H3>
								<p className="text-pretty text-base text-foreground/75 leading-relaxed">
									{t.steps[i]}
								</p>
							</li>
						))}
					</ol>
				</section>
				<Examples calendar={calendar} locale={locale} offer={offer} />
				<Founder locale={locale} />
			</GridContainer>
			<section
				className="relative border-grid-line border-t bg-card"
				id="terms"
			>
				<GridContainer className="flex flex-col items-center py-12 text-center md:py-16">
					<H2 className="max-w-[24ch] text-balance">{t.close}</H2>
					<p className="mt-4 mb-6 max-w-[57ch] text-pretty text-base text-foreground/80 leading-relaxed md:text-lg">
						{t.consultation}
					</p>
					<div
						className="group-has-[#request-sent]/funnel:hidden [@media(scripting:none)]:hidden"
						id="request"
					>
						<RequestButton title={t.cta} />
					</div>
					<p className="mt-4 max-w-[58ch] text-balance text-base text-muted-foreground">
						{t.terms}
					</p>
				</GridContainer>
			</section>
		</div>
	);
}
