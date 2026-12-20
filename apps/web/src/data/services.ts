export interface Service {
	deliverableCount: number;
	faqCount: number;
	featureCount: number;
	painPointCount: number;
	proof?: {
		caseStudySlug: string;
		/** The picture for a still proof, or the stand-in before a live scene
		 * loads when the project has no card picture. */
		image?: string;
		/** Two screens to show under the approach, instead of the project's first two. */
		shots?: string[];
		/** The screens' shape, when it is not 16:10 (CSS aspect-ratio). */
		shotAspect?: string;
		/** Show the picture itself where the project would play its live scene. */
		still?: boolean;
		imageClassName?: string;
	};
	slug: string;
	toolCount: number;
	translationKey: string;
}

export const services: Service[] = [
	{
		slug: "landing-pages",
		translationKey: "landingPages",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 5,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "hyyve",
			image: "/images/case-studies/hyyve/hero.webp",
			// A landing page is shown as the page itself, not as a diagram.
			still: true,
		},
	},
	{
		slug: "seo-geo",
		translationKey: "seoGeo",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 5,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "maerkische-projekt-bau",
			shots: [
				"/images/case-studies/mp-bau-construction/site-hero.webp",
				"/images/case-studies/mp-bau-construction/references.webp?v=065b54f",
			],
		},
	},
	{
		slug: "coaching",
		translationKey: "coaching",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 4,
		painPointCount: 3,
		faqCount: 4,
	},
	{
		slug: "ai-chatbots",
		translationKey: "aiChatbots",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 5,
		painPointCount: 3,
		faqCount: 5,
		proof: {
			caseStudySlug: "maerkische-projekt-bau",
			shots: [
				"/images/case-studies/mp-bau-construction/chatbot.webp?v=065b54f",
			],
		},
	},
	{
		slug: "wordpress-migration",
		translationKey: "wordpressMigration",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 5,
		painPointCount: 3,
		faqCount: 5,
		proof: {
			caseStudySlug: "maerkische-projekt-bau",
			// A migration is judged by the site that came out of it: its real
			// first screen and two of its pages, not the internal portal.
			image: "/images/case-studies/mp-bau-construction/site-hero.webp",
			shots: [
				"/images/case-studies/mp-bau-construction/references.webp?v=065b54f",
				"/images/case-studies/mp-bau-construction/team.webp?v=065b54f",
			],
			still: true,
		},
	},
	{
		slug: "ai-consulting",
		translationKey: "aiConsulting",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 6,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "maerkische-projekt-bau",
			shots: [
				"/images/case-studies/mp-bau-construction/admin-portal.webp?v=065b54f",
			],
		},
	},
	{
		slug: "mvp-development",
		translationKey: "mvpDevelopment",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 6,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "screencurve",
			// Screencurve's views are 1512:768, as the case study's gallery
			shotAspect: "1512 / 768",
		},
	},
	{
		slug: "ai-automation",
		translationKey: "aiAutomation",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 6,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "maerkische-projekt-bau",
			shots: [
				"/images/case-studies/mp-bau-construction/admin-portal.webp?v=065b54f",
			],
		},
	},
	{
		slug: "full-stack-applications",
		translationKey: "fullStackApps",
		featureCount: 6,
		deliverableCount: 5,
		toolCount: 6,
		painPointCount: 3,
		faqCount: 4,
		proof: {
			caseStudySlug: "finanzierungszertifikat",
			shots: [
				"/images/case-studies/ohyp-fintech/form-step-v2.webp",
				"/images/case-studies/ohyp-fintech/admin-dashboard-v2.webp",
			],
		},
	},
];

export function getServiceBySlug(slug: string): Service | undefined {
	return services.find((s) => s.slug === slug);
}
