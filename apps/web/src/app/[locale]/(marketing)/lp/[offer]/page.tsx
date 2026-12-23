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
import { HeroArt } from "@/components/campaign/hero-art";
import { campaignFor } from "@/components/campaign/offers";
import { Evidence, Examples, Founder } from "@/components/campaign/proof";
import { RequestButton, RequestForm } from "@/components/campaign/request-form";
import { ConsentBanner } from "@/components/marketing/consent-banner";
import MarkDrawing from "@/components/marketing/mark-drawing";
import { GridContainer } from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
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
				className="grid items-center gap-y-6 px-6 pt-5 pb-10 md:grid-cols-[1fr_1.15fr] md:gap-x-8 md:py-6 lg:gap-x-14 lg:pl-[max(1.5rem,calc((100%-var(--site-width))/2+1.5rem))] min-[82.5rem]:grid-cols-[calc(var(--site-width)/2-70px)_1fr] max-md:[@media(max-height:610px)]:pt-1 max-md:[@media(max-height:780px)]:pt-3 max-md:[@media(max-height:850px)]:gap-y-3"
				id="concept"
			>
				<div className="@container w-full min-w-0 max-w-[600px] max-md:mx-auto">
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
					<h1 className="font-display text-[clamp(1.625rem,9.3cqi,3.5rem)] text-foreground leading-[1.04] tracking-[-0.045em]">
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
				<HeroArt locale={locale} offer={offer} targeted={t.targeted} />
			</section>
			<GridContainer>
				<CampaignChart calendar={calendar} locale={locale} offer={offer} />
				{offer === "launch" && <Evidence local={local} locale={locale} />}
				<section
					className="grid items-start gap-8 border-grid-line-strong border-t py-12 md:py-16 lg:grid-cols-2 lg:gap-x-5"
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
				<GridContainer className="pb-16 md:pb-24">
					<StaggerChildren className="@container/offer">
						<div className="section-inverted relative isolate grid @min-[57rem]/offer:min-h-[22rem] grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] @min-[36rem]/offer:px-10 @min-[57rem]/offer:px-16 px-6 @min-[36rem]/offer:py-12 @min-[57rem]/offer:py-12 py-10 [overflow-wrap:anywhere]">
							<div className="pointer-events-none absolute inset-y-0 @min-[57rem]/offer:-right-[4%] -z-10 @min-[57rem]/offer:flex hidden w-[60%] items-center">
								<MarkDrawing className="h-auto w-full" />
							</div>
							<div className="@min-[57rem]/offer:max-w-[30rem]">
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
							<div className="w-full min-w-0 max-w-[22rem]" id="request">
								<RequestButton title={t.cta} />
								<p className="mt-3 text-balance text-foreground/80 text-sm leading-5">
									{t.benefit}
								</p>
							</div>
						</div>
					</StaggerChildren>
				</GridContainer>
			</section>
		</div>
	);
}
