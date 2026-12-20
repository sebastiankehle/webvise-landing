/** A broad field webvise has built for. `proof` lists the projects that back
 * the page, with a focused crop where the default scene shows a different task; `services` are the offerings
 * its three "what webvise builds" lines link to, in the same order. */
export interface Industry {
	cover?: string;
	proof: string[];
	services: [string, string, string];
	slug: string;
}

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
	},
	{
		slug: "manufacturing",
		cover: "/images/case-studies/kernspan/assembly-v2.webp",
		proof: ["old-world-labs", "kernspan"],
		services: ["landing-pages", "seo-geo", "website-to-app-upgrades"],
	},
	{
		slug: "media-entertainment",
		proof: ["screencurve", "rautenberg-pitch-engine"],
		services: [
			"full-stack-applications",
			"company-brain-memory-systems",
			"ai-consulting",
		],
	},
	{
		slug: "software-it",
		cover: "/images/case-studies/hyyve/hero.webp",
		proof: ["hyyve", "keel", "morrow", "vellkeep"],
		services: [
			"landing-pages",
			"mvp-development",
			"agentic-workflow-automation",
		],
	},
	{
		slug: "professional-services",
		proof: ["finanzierungszertifikat", "von-platen-coaching", "relay"],
		services: [
			"landing-pages",
			"landing-pages",
			"client-portals-business-apps",
		],
	},
	{
		slug: "local-business",
		cover: "/images/case-studies/mp-bau-construction/references.webp?v=065b54f",
		proof: ["von-platen-coaching", "maerkische-projekt-bau", "kernspan"],
		services: ["seo-geo", "landing-pages", "wordpress-migration"],
	},
];

export function getIndustryBySlug(slug: string): Industry | undefined {
	return industries.find((industry) => industry.slug === slug);
}
