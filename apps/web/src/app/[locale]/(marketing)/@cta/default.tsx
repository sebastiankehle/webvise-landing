import { getTranslations } from "next-intl/server";

import FooterCtaBanner, {
	bannerCovers,
} from "@/components/marketing/footer-cta-banner";
import { pinLocale } from "@/i18n/static-locale";

export default async function DefaultCta({
	params,
}: {
	params: Promise<{ locale: string; rest?: string[] }>;
}) {
	const locale = await pinLocale(params);
	const [section, slug] = (await params).rest ?? [];
	// The planner, site checks and newsletter flows already have a next step.
	const showBanner =
		section === "tools"
			? slug === "robots-llms-generator"
			: section &&
				["services", "case-studies", "about", "blog", "decks"].includes(
					section
				);
	if (!showBanner) {
		return null;
	}
	const t = await getTranslations("footer");
	const offer =
		(section === "services" || section === "decks") &&
		slug &&
		t.has(`offers.${slug}.headline`)
			? slug
			: null;
	return (
		<FooterCtaBanner
			buttonText={t("ctaButton")}
			covers={bannerCovers(locale, offer)}
			headline={offer ? t(`offers.${offer}.headline`) : t("ctaHeadline")}
			shortPage={section === "decks"}
			subtext={offer ? t(`offers.${offer}.body`) : t("ctaSubtext")}
		/>
	);
}
