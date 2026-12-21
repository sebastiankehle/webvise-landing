export interface CustomSystem {
	capabilityCount: number;
	exampleCount: number;
	faqCount: number;
	moduleCount: number;
	outcomeCount: number;
	proof?: {
		caseStudySlug: string;
		/** The picture for a still proof, or the stand-in before a live scene
		 * loads when the project has no card picture. */
		image?: string;
		shots?: string[];
		/** The screens' shape, when it is not 16:10 (CSS aspect-ratio). */
		shotAspect?: string;
		still?: boolean;
		imageClassName?: string;
	};
	slug: string;
	translationKey: string;
}

export const customSystems: CustomSystem[] = [
	{
		slug: "internal-tools-dashboards",
		translationKey: "internalTools",
		exampleCount: 6,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
		proof: {
			caseStudySlug: "relay",
			image: "/images/case-studies/relay/view-3.webp",
			still: true,
			shots: [
				"/images/case-studies/relay/view-1.webp",
				"/images/case-studies/relay/view-2.webp",
			],
		},
	},
	{
		slug: "agentic-workflow-automation",
		translationKey: "aiWorkflows",
		exampleCount: 6,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
		proof: {
			caseStudySlug: "keel",
			shots: [
				"/images/case-studies/keel/view-2.webp",
				"/images/case-studies/keel/view-3.webp",
			],
		},
	},
	{
		slug: "company-brain-memory-systems",
		translationKey: "companyBrain",
		exampleCount: 6,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
		proof: {
			caseStudySlug: "vellkeep",
			shots: [
				"/images/case-studies/vellkeep/decision.webp",
				"/images/case-studies/vellkeep/connectors.webp",
			],
		},
	},
	{
		slug: "client-portals-business-apps",
		translationKey: "portals",
		exampleCount: 5,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
		proof: {
			caseStudySlug: "finanzierungszertifikat",
			image: "/images/case-studies/ohyp-fintech/admin-dashboard-v2.webp",
			// A portal has two sides: what the client fills in, what the team sees.
			shots: [
				"/images/case-studies/ohyp-fintech/form-step-v2.webp",
				"/images/case-studies/ohyp-fintech/admin-dashboard-v2.webp",
			],
		},
	},
	{
		slug: "booking-event-platforms",
		translationKey: "booking",
		exampleCount: 6,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
	},
	{
		slug: "website-to-app-upgrades",
		translationKey: "websiteApps",
		exampleCount: 5,
		capabilityCount: 6,
		moduleCount: 6,
		outcomeCount: 4,
		faqCount: 3,
		proof: {
			caseStudySlug: "finanzierungszertifikat",
			image: "/images/case-studies/ohyp-fintech/form-step-v2.webp",
			still: true,
			shots: [
				"/images/case-studies/ohyp-fintech/landing-v2.webp",
				"/images/case-studies/ohyp-fintech/admin-dashboard-v2.webp",
			],
		},
	},
];

export function getCustomSystemBySlug(slug: string): CustomSystem | undefined {
	return customSystems.find((system) => system.slug === slug);
}
