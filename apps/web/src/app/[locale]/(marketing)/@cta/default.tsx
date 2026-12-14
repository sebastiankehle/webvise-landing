import { getTranslations } from "next-intl/server";

import FooterCtaBanner, {
	bannerCovers,
} from "@/components/marketing/footer-cta-banner";
import { routing } from "@/i18n/routing";
import { pinLocale } from "@/i18n/static-locale";

export default async function DefaultCta({
	params,
}: {
	params: Promise<{ locale: string; rest?: string[] }>;
}) {
	const locale = await pinLocale(params);
	const t = await getTranslations("footer");
	const section = (await params).rest?.[0];
	// The confirmation, unsubscribe and unknown routes have no localized pathname.
	const shortPage =
		section === "decks" ||
		section === "imprint" ||
		!Object.hasOwn(routing.pathnames, `/${section}`);
	return (
		<FooterCtaBanner
			buttonText={t("ctaButton")}
			covers={bannerCovers(locale)}
			headline={t("ctaHeadline")}
			shortPage={shortPage}
			subtext={t("ctaSubtext")}
		/>
	);
}
