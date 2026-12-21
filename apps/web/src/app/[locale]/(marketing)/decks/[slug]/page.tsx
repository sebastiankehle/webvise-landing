import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import { ArrowLink } from "@/components/marketing/action";
import ReportDownloadForm from "@/components/marketing/report-download-form";
import SectionWrapper from "@/components/marketing/section-wrapper";
import { Body, Caption, H1, Lead, Muted } from "@/components/ui/typography";
import { getDeckBySlug, getDeckTitle, serviceDecks } from "@/data/decks";
import { getOfferingBySlug } from "@/data/offerings";
import { pinLocale } from "@/i18n/static-locale";
import {
	offeringDetail,
	offeringTagline,
	offeringTitle,
} from "@/lib/offering-content";

const DECK_PAGE_CARDS = [0, 1, 2] as const;

async function deckCopy(slug: string) {
	const deck = getDeckBySlug(slug);
	if (!deck) {
		notFound();
	}
	const offering = getOfferingBySlug(slug);
	const t = await getTranslations("deckGate");
	if (!offering) {
		return {
			deck,
			t,
			offering,
			title: getDeckTitle(deck, await getLocale()),
			pages: DECK_PAGE_CARDS.map((i) => t(`pages.${i}.description`)),
			description: t("overview"),
		};
	}
	const [ts, tc] = await Promise.all([
		getTranslations("services"),
		getTranslations("customSystems"),
	]);
	const detail = offeringDetail(offering, ts, tc);
	return {
		deck,
		t,
		offering,
		pages: [
			detail.painPoints[0]?.description,
			detail.outcome,
			detail.faqItems[0]?.question,
		],
		title: offeringTitle(offering, ts, tc),
		description: offeringTagline(offering, ts, tc),
	};
}

export function generateStaticParams() {
	return serviceDecks.map((deck) => ({ slug: deck.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
	await pinLocale(params);
	const { slug } = await params;
	const { title, description } = await deckCopy(slug);

	return {
		title,
		description,
		robots: { index: false, follow: false },
	};
}

export default async function DeckGatePage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	await pinLocale(params);
	const { slug } = await params;
	const { deck, t, title, description, offering, pages } = await deckCopy(slug);

	return (
		<SectionWrapper className="py-16 md:py-32" id="deck-gate">
			<div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
				<div>
					<Caption className="text-brand-readable">{t("eyebrow")}</Caption>
					<H1 className="mt-3 hyphens-auto [overflow-wrap:anywhere]">
						{title}
					</H1>
					<Lead className="mt-4">{description}</Lead>
					{offering ? (
						<ArrowLink
							className="mt-6 min-h-11"
							href={{
								pathname: "/services/[slug]",
								params: { slug: offering.slug },
							}}
						>
							{t("serviceLink")}
						</ArrowLink>
					) : (
						<ArrowLink className="mt-6 min-h-11" href="/services">
							{t("allServices")}
						</ArrowLink>
					)}
				</div>
				<div className="lg:pt-2">
					<ReportDownloadForm
						buttonLabel={t("formButton")}
						className="my-0"
						description={t("formDescription")}
						reportId={deck.reportId}
						title={t("formTitle")}
					/>
				</div>
			</div>
			<div className="mt-14 grid gap-5 md:grid-cols-3">
				{DECK_PAGE_CARDS.map((i) => (
					<div className="surface-card p-6 md:p-7" key={i}>
						<Caption className="block text-brand-readable">
							{String(i + 1).padStart(2, "0")}
						</Caption>
						<Body className="mt-5 font-medium text-base text-foreground">
							{t(`pages.${i}.title`)}
						</Body>
						<Muted className="mt-1.5 text-base leading-relaxed">
							{pages[i] ?? t(`pages.${i}.description`)}
						</Muted>
					</div>
				))}
			</div>
		</SectionWrapper>
	);
}
