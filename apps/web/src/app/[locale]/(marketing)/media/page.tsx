import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { type LocaleParams, pinLocale } from "@/i18n/static-locale";
import {
	generateAlternates,
	localizedUrl,
	shareImage,
	shareTitle,
	tabTitle,
} from "@/lib/seo";
import MediaContent from "./media-content";
import { MediaHero } from "./media-hero";

export async function generateMetadata({
	params,
}: {
	params: LocaleParams;
}): Promise<Metadata> {
	await pinLocale(params);
	const [t, locale] = await Promise.all([
		getTranslations("media"),
		getLocale(),
	]);
	const title = t("title");
	const description = t("description");

	return {
		title: tabTitle(title),
		description,
		robots: { index: false, follow: false },
		alternates: generateAlternates("/media", locale),
		openGraph: {
			title: shareTitle(title),
			description,
			siteName: "webvise",
			url: localizedUrl("/media", locale),
			images: [shareImage(title)],
		},
	};
}

export default async function MediaPage({ params }: { params: LocaleParams }) {
	await pinLocale(params);
	// The assets carry the home page's headline in English, in both locales,
	// as the share image does
	const [tHome, messages] = await Promise.all([
		getTranslations({ locale: "en", namespace: "home" }),
		getMessages(),
	]);
	const tagline = [
		tHome("hero.titleLead"),
		tHome.markup("hero.titleRest", { nb: (chunks) => chunks }),
	] as const;

	return (
		<NextIntlClientProvider messages={{ media: messages.media }}>
			<MediaHero />
			<MediaContent tagline={tagline} />
		</NextIntlClientProvider>
	);
}
