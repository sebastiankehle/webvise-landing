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
	const local = t.targeted && offer === "launch";

	return (
		<div className="group/funnel">
			<section
				className="mx-auto grid max-w-[1232px] items-center gap-y-6 px-6 pt-5 pb-10 md:grid-cols-[1.14fr_1fr] md:gap-x-7 md:px-12 md:py-14 lg:gap-x-10 lg:py-[clamp(4rem,7vw,7.5rem)] [@media(max-height:610px)]:pt-1 [@media(max-height:780px)]:pt-3 [@media(max-height:850px)]:gap-y-3"
				id="concept"
			>
				<div className="@container mx-auto w-full min-w-0 max-w-[600px]">
					<div className="mb-4 flex @max-[20.5rem]:hidden w-fit items-center gap-2 text-base text-muted-foreground [@media(max-height:839px)]:hidden">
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
					<p className="my-4 max-w-[46ch] text-pretty @min-[30rem]:text-lg text-base text-foreground/80 leading-normal md:my-6 md:leading-relaxed [@media(max-height:700px)]:leading-snug [@media(max-height:780px)]:leading-normal [@media(max-height:839px)]:my-2.5">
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
				{offer === "launch" && <Evidence local={local} locale={locale} />}
				<section
					className="grid items-start gap-8 border-grid-line-strong border-t py-12 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
					id="process"
				>
					<div>
						<H2 className="max-w-[19ch] text-balance tracking-[-.035em]">
							{t.process}
						</H2>
						<p className="mt-4 max-w-[54ch] text-pretty text-foreground/80 leading-relaxed md:text-lg">
							{t.intro}
						</p>
					</div>
					<ol className="grid gap-6 md:gap-8">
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
				<Examples
					calendar={calendar}
					local={local}
					locale={locale}
					offer={offer}
				/>
				<Founder calendar={calendar} locale={locale} offer={offer} />
			</GridContainer>

			<section
				aria-labelledby="invite"
				className="group-has-[#request-sent]/funnel:hidden [@media(scripting:none)]:hidden"
				id="terms"
			>
				<GridContainer className="@container/offer max-w-[1232px] pb-16 md:px-12 md:pb-24">
					<div className="relative isolate grid @min-[57rem]/offer:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] grid-cols-1 items-center @min-[57rem]/offer:gap-16 gap-7 overflow-hidden rounded-[20px] bg-brand-surface @min-[36rem]/offer:px-10 @min-[57rem]/offer:px-16 px-6 @min-[36rem]/offer:py-12 @min-[57rem]/offer:py-[4.5rem] py-9 [overflow-wrap:anywhere]">
						<div
							aria-hidden
							className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(var(--brand-border)_1px,transparent_1px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_55%)]"
						/>
						<div>
							<H2
								className="max-w-[24ch] hyphens-auto text-balance tracking-[-.035em]"
								id="invite"
							>
								{t.close}
							</H2>
							<p className="mt-4 max-w-[53ch] text-pretty text-base text-foreground/80 leading-relaxed md:text-lg">
								{t.consultation}
							</p>
						</div>
						<div
							className="w-full min-w-0 max-w-[25rem] @min-[57rem]/offer:justify-self-end"
							id="request"
						>
							<RequestButton title={t.cta} />
							<p className="mt-3 text-balance text-center text-foreground/80 text-sm leading-5">
								{t.benefit}
							</p>
						</div>
					</div>
				</GridContainer>
			</section>
		</div>
	);
}
