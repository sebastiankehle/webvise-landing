import { versioned } from "@/data/asset-version";

export function serviceScreens(locale: string) {
	return {
		launch: `/images/home/services/mpb-projects-${locale}.jpg`,
		operate: versioned(
			`/images/case-studies/screencurve/ask-the-film-scene${locale === "de" ? "-de" : ""}.webp`
		),
		automate: `/images/case-studies/vellkeep/atlas${locale === "de" ? "-de" : ""}.webp`,
	};
}
