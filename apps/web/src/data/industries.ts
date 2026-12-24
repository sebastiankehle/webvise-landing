/** A broad field webvise has built for. `proof` lists the projects that back
 * the page; `services` are the offerings
 * its three "what webvise builds" lines link to, in the same order. */
export interface Industry {
	/** One picture, or one per language where the site it shows has both. */
	cover?: string | Record<"de" | "en", string>;
	proof: string[];
	services: [string, string, string];
	slug: string;
	/** The opening's windows: main, behind, before. Each is a project's cover or,
	 * with a number, that picture of it. */
	windows: [IndustryWindow, IndustryWindow, IndustryWindow];
}

type IndustryWindow = [project: string, image?: number];

export const industries: Industry[] = [
	{
		slug: "construction-real-estate",
		cover:
			"/images/case-studies/mp-bau-construction/admin-portal.webp?v=065b54f",
		proof: ["maerkische-projekt-bau", "finanzierungszertifikat"],
		services: [
			"landing-pages",
			"ai-automation",
			"client-portals-business-apps",
		],
		windows: [
			["maerkische-projekt-bau", 3],
			["finanzierungszertifikat"],
			["maerkische-projekt-bau", 0],
		],
	},
	{
		slug: "manufacturing",
		cover: "/images/case-studies/kernspan/assembly-v2.webp",
		proof: ["old-world-labs", "kernspan"],
		services: ["landing-pages", "seo-geo", "website-to-app-upgrades"],
		windows: [["kernspan"], ["old-world-labs"], ["kernspan", 1]],
	},
	{
		slug: "media-entertainment",
		proof: ["screencurve", "rautenberg-pitch-engine"],
		services: [
			"full-stack-applications",
			"company-brain-memory-systems",
			"ai-consulting",
		],
		windows: [
			["screencurve"],
			["screencurve", 2],
			["rautenberg-pitch-engine", 0],
		],
	},
	{
		slug: "software-it",
		cover: {
			de: "/images/case-studies/hyyve/hero-de-v3.webp",
			en: "/images/case-studies/hyyve/hero-v3.webp",
		},
		proof: ["hyyve", "keel", "morrow", "vellkeep"],
		services: [
			"landing-pages",
			"mvp-development",
			"agentic-workflow-automation",
		],
		windows: [["hyyve"], ["morrow"], ["keel"]],
	},
	{
		slug: "professional-services",
		proof: ["finanzierungszertifikat", "von-platen-coaching", "relay"],
		services: [
			"landing-pages",
			"landing-pages",
			"client-portals-business-apps",
		],
		windows: [["finanzierungszertifikat"], ["relay"], ["von-platen-coaching"]],
	},
	{
		slug: "local-business",
		cover: {
			de: "/images/case-studies/mp-bau-construction/site-hero-de-v3.webp",
			en: "/images/case-studies/mp-bau-construction/site-hero-en-v3.webp",
		},
		proof: ["maerkische-projekt-bau", "von-platen-coaching", "kernspan"],
		services: ["seo-geo", "landing-pages", "wordpress-migration"],
		windows: [
			["maerkische-projekt-bau", 3],
			["kernspan"],
			["von-platen-coaching"],
		],
	},
];

export function industryCover({ cover }: Industry, locale: string) {
	return typeof cover === "object"
		? cover[locale === "en" ? "en" : "de"]
		: cover;
}

export function getIndustryBySlug(slug: string): Industry | undefined {
	return industries.find((industry) => industry.slug === slug);
}
