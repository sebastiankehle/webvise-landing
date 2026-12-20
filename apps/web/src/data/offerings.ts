import { getServiceBySlug, type Service } from "@/data/services";
import { type CustomSystem, getCustomSystemBySlug } from "@/data/systems";

export type OfferingGroupKey = "launch" | "operate" | "automate";

export type Offering =
	| {
			group: OfferingGroupKey;
			kind: "service";
			service: Service;
			slug: string;
	  }
	| {
			group: OfferingGroupKey;
			kind: "system";
			slug: string;
			system: CustomSystem;
	  };

export interface OfferingGroup {
	items: Offering[];
	key: OfferingGroupKey;
}

function serviceOffering(slug: string, group: OfferingGroupKey): Offering {
	const service = getServiceBySlug(slug);
	if (!service) {
		throw new Error(`Missing service offering: ${slug}`);
	}

	return {
		group,
		kind: "service",
		service,
		slug,
	};
}

function systemOffering(slug: string, group: OfferingGroupKey): Offering {
	const system = getCustomSystemBySlug(slug);
	if (!system) {
		throw new Error(`Missing system offering: ${slug}`);
	}

	return {
		group,
		kind: "system",
		slug,
		system,
	};
}

export const offeringGroups: OfferingGroup[] = [
	{
		key: "launch",
		items: [
			serviceOffering("landing-pages", "launch"),
			serviceOffering("seo-geo", "launch"),
			serviceOffering("mvp-development", "launch"),
			systemOffering("website-to-app-upgrades", "launch"),
			serviceOffering("wordpress-migration", "launch"),
		],
	},
	{
		key: "operate",
		items: [
			systemOffering("internal-tools-dashboards", "operate"),
			systemOffering("client-portals-business-apps", "operate"),
			systemOffering("booking-event-platforms", "operate"),
			serviceOffering("full-stack-applications", "operate"),
			serviceOffering("coaching", "operate"),
		],
	},
	{
		key: "automate",
		items: [
			serviceOffering("ai-consulting", "automate"),
			serviceOffering("ai-chatbots", "automate"),
			systemOffering("company-brain-memory-systems", "automate"),
			serviceOffering("ai-automation", "automate"),
			systemOffering("agentic-workflow-automation", "automate"),
		],
	},
];

export const offerings = offeringGroups.flatMap((group) => group.items);

// Longer guides for readers comparing approaches before they start a project.
export const offeringArticles: Partial<Record<string, string>> = {
	"landing-pages": "landing-page-cost-2026",
	"seo-geo": "website-audit-checklist",
	"mvp-development": "how-long-does-it-take-to-build-an-mvp",
	"website-to-app-upgrades": "landing-page-conversion-tracking",
	"wordpress-migration": "wordpress-to-nextjs-migration-faq",
	"internal-tools-dashboards": "replace-excel-with-web-app",
	"client-portals-business-apps": "client-portal-development",
	"full-stack-applications": "custom-web-application-cost-2026",
	coaching: "claude-code-rollout",
	"ai-consulting": "where-to-start-with-ai-no-use-case",
	"ai-chatbots": "ai-receptionist-build-vs-buy",
	"company-brain-memory-systems": "how-to-set-up-a-company-knowledge-base",
	"ai-automation": "ai-automation-roi-calculation",
	"agentic-workflow-automation": "ai-document-automation-small-business",
};

export function getOfferingBySlug(slug: string): Offering | undefined {
	return offerings.find((offering) => offering.slug === slug);
}

export function getRelatedOfferings(slug: string, count = 2): Offering[] {
	const offering = getOfferingBySlug(slug);
	if (!offering) {
		return [];
	}

	const sameGroup =
		offeringGroups
			.find((group) => group.key === offering.group)
			?.items.filter((item) => item.slug !== slug) ?? [];
	const fallback = offerings.filter(
		(item) =>
			item.slug !== slug &&
			!sameGroup.some((groupItem) => groupItem.slug === item.slug)
	);

	return [...sameGroup, ...fallback].slice(0, count);
}

export function getOfferingProof(offering: Offering) {
	return offering.kind === "service"
		? offering.service.proof
		: offering.system.proof;
}

export function getOfferingTranslationKey(offering: Offering) {
	return offering.kind === "service"
		? offering.service.translationKey
		: offering.system.translationKey;
}
