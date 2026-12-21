import { getTranslations, setRequestLocale } from "next-intl/server";

import FooterCtaBanner, {
	bannerCovers,
} from "@/components/marketing/footer-cta-banner";
import { getBlogPostBySlug, getBlogPosts } from "@/data/blog";

export function generateStaticParams() {
	return getBlogPosts("en").map((p) => ({ slug: p.slug }));
}

// A broad tag like "AI" can obscure the decision a particular article covers.
const ARTICLE_CTA: Record<string, string> = {
	"ai-act-transparency-obligations-2026": "controls",
	"ai-receptionist-build-vs-buy": "calls",
	"ai-coding-tools-agents-enterprise-guide": "rollout",
	"ai-powered-development-workflow": "rollout",
	"agents-md-production-template": "rollout",
	"ai-agent-skills-directory": "rollout",
	"chatgpt-dots-for-business": "rollout",
	"hermes-agent-production-deployment": "rollout",
	"hermes-profiles-guide": "rollout",
	"hermes-desktop-personal-agent-runtime": "rollout",
	"fat-skills-thin-harness": "rollout",
	"fable-5-repo-hardening-before-suspension": "controls",
	"best-local-ai-models-2026": "usage",
	"claude-fable-5-extended-gpt-5-6-competition": "usage",
	"fable-5-leaves-subscriptions-usage-credits": "usage",
	"fable-5-redeployment-what-it-means": "usage",
	"stop-hitting-claude-usage-limits": "usage",
	"kimi-k2-6-release": "usage",
	"ai-automation-construction-companies": "automation",
	"ai-automation-cost-2026": "automation",
	"ai-automation-roi-calculation": "automation",
	"ai-document-automation-small-business": "automation",
	"ai-knowledge-layer-guide": "knowledge",
	"ai-search-referrals-first-data": "seo",
	"automate-proposal-creation-ai": "automation",
	"business-knowledge-base-without-rag": "knowledge",
	"businesses-in-chatgpt": "seo",
	"claude-code-rollout": "rollout",
	"claude-ship-approval-policy": "agent",
	"client-portal-development": "portal",
	"codex-sites-vs-custom-web-app": "software",
	"custom-web-application-cost-2026": "budget",
	"document-sops-with-ai": "automation",
	"does-ai-content-rank-on-google": "seo",
	"framer-website-performance-problems": "performance",
	"how-long-does-it-take-to-build-an-mvp": "product",
	"how-much-does-a-website-cost": "budget",
	"how-to-set-up-a-company-knowledge-base": "knowledge",
	"landing-page-cost-2026": "budget",
	"llm-wiki-3-month-report": "knowledge",
	"multilingual-website-guide": "seo",
	"mvp-analytics-checklist": "product",
	"mvp-development-cost-2026": "product",
	"mvp-requirements-document-template": "product",
	"openai-privacy-filter-agent-governance": "agent",
	"php2shell-php-wordpress-security-update": "maintenance",
	"rag-in-2026-decision-tree": "knowledge",
	"replace-excel-with-web-app": "software",
	"software-product-liability": "controls",
	"update-website-without-cms": "leads",
	"vercel-breach-response-playbook": "maintenance",
	"web-application-security-requirements-checklist": "controls",
	"website-accessibility-requirements-2026": "leads",
	"website-audit-checklist": "performance",
	"website-maintenance-costs": "maintenance",
	"website-speed-and-conversions": "performance",
	"why-we-bet-on-vercel": "software",
	"wordpress-security-risks": "maintenance",
	"wordpress-seo-spam-injection": "maintenance",
	"wordpress-slow-on-mobile": "performance",
};

const TAG_TO_CTA: Record<string, string> = {
	"AI Agents": "agent",
	AI: "ai",
	Automation: "automation",
	MCP: "ai",
	WordPress: "platform",
	TYPO3: "platform",
	Squarespace: "platform",
	Webflow: "platform",
	Framer: "platform",
	CMS: "platform",
	SEO: "seo",
	Performance: "performance",
	"Lead Generation": "leads",
	Copywriting: "leads",
	Marketing: "leads",
};

function getCtaCategory(tags?: string[]): string | null {
	if (!tags?.length) {
		return null;
	}
	for (const tag of tags) {
		if (TAG_TO_CTA[tag]) {
			return TAG_TO_CTA[tag];
		}
	}
	return null;
}

export default async function BlogCta({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	const { locale, slug } = await params;
	setRequestLocale(locale);
	const post = getBlogPostBySlug(slug, locale);
	const t = await getTranslations("blog");

	const category = ARTICLE_CTA[slug] ?? getCtaCategory(post?.tags);
	const headline = category ? t(`ctas.${category}.headline`) : t("ctaTitle");
	const subtext = category
		? t(`ctas.${category}.description`)
		: t("ctaDescription");

	return (
		<FooterCtaBanner
			buttonText={t("ctaButton")}
			covers={bannerCovers(locale)}
			headline={headline}
			subtext={subtext}
		/>
	);
}
