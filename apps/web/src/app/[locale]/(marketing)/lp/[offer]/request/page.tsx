import { ArrowLeft } from "lucide-react";
import {
	attribution,
	type CampaignProps,
	campaignMetadata,
	selection,
} from "@/components/campaign/campaign";
import { campaignFor } from "@/components/campaign/offers";
import { RequestForm } from "@/components/campaign/request-form";
import { ConsentBanner } from "@/components/marketing/consent-banner";
import { GridContainer } from "@/components/marketing/section-wrapper";
import { H1 } from "@/components/ui/typography";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({ params }: CampaignProps) {
	const { locale, offer } = await selection(params);
	const t = campaignFor(locale, offer);
	return campaignMetadata(offer, locale, t.link, t.summary, true);
}

export default async function RequestPage({
	params,
	searchParams,
}: CampaignProps) {
	const { locale, offer } = await selection(params);
	const query = attribution(await searchParams);
	const t = campaignFor(locale, offer, query.utm_content);
	const de = locale === "de";

	return (
		<GridContainer className="max-w-[620px] pt-2 pb-10 sm:py-10">
			<Link
				className="mb-5 inline-flex min-h-11 items-center gap-2 text-base text-muted-foreground"
				href={{ pathname: "/lp/[offer]", params: { offer }, query }}
			>
				<ArrowLeft aria-hidden size={16} />
				{de ? "Zur Leistung" : "Back to the service"}
			</Link>
			<H1 className="mb-3 text-balance text-[1.75rem] leading-tight md:text-[2rem]">
				{t.close}
			</H1>
			<p className="mb-6 text-base">{t.consultation}</p>
			<RequestForm
				benefit={t.benefit}
				locale={locale}
				offer={offer}
				query={query}
				title={t.cta}
			/>
			<p className="mt-7 text-pretty border-grid-line-strong border-t pt-5 text-base text-muted-foreground">
				{t.terms}
			</p>
			<ConsentBanner inline />
		</GridContainer>
	);
}
