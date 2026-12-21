import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type OfferingGroupKey, offeringGroups } from "@/data/offerings";
import { pinLocale } from "@/i18n/static-locale";
import { generateAlternates, localizedUrl, shareTitle } from "@/lib/seo";

export const offers = offeringGroups.map(({ key }) => key);
export type Offer = OfferingGroupKey;
export type Language = "de" | "en";
export interface CampaignProps {
	params: Promise<{ locale: string; offer: string }>;
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}
const isOffer = (value: string): value is Offer =>
	offers.some((x) => x === value);

export async function selection(params: CampaignProps["params"]) {
	const locale = await pinLocale(params);
	const { offer } = await params;
	if (!isOffer(offer) || (locale !== "de" && locale !== "en")) {
		notFound();
	}
	return { locale, offer } as const;
}

// Keep readable ad names, including spaces, accents and ampersands.
const SAFE_UTM = /^[\p{L}\p{M}\p{N} ._~&()–-]+$/u;

export function attribution(search: Awaited<CampaignProps["searchParams"]>) {
	const query: Record<string, string> = {};
	for (const key of [
		"utm_source",
		"utm_medium",
		"utm_campaign",
		"utm_content",
	]) {
		const value = search[key];
		const name = typeof value === "string" ? value.trim() : "";
		if (SAFE_UTM.test(name)) {
			query[key] = name.slice(0, 120);
		}
	}
	return query;
}

export function campaignMetadata(
	offer: Offer,
	locale: Language,
	title: string,
	description: string,
	request = false
): Metadata {
	const path = `/lp/${offer}${request ? "/request" : ""}`;
	const images = [
		{
			url: `/images/campaign/${offer}-${locale}.jpg`,
		},
	];
	return {
		title,
		description,
		alternates: generateAlternates(path, locale),
		robots: {
			index: false,
			follow: false,
			googleBot: { index: false, follow: false },
		},
		openGraph: {
			title: shareTitle(title),
			description,
			url: localizedUrl(path, locale),
			siteName: "webvise",
			images,
		},
		twitter: { card: "summary_large_image", title, description, images },
	};
}
