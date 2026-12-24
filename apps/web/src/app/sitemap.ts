import type { MetadataRoute } from "next";

import { blogPosts } from "@/data/blog";
import { getCaseStudies } from "@/data/case-studies";
import { industries } from "@/data/industries";
import { offerings } from "@/data/offerings";
import { routing } from "@/i18n/routing";
import { generateAlternates, localizedUrl } from "@/lib/seo";

type ChangeFrequency = NonNullable<
	MetadataRoute.Sitemap[number]["changeFrequency"]
>;

interface EntryOptions {
	changeFrequency: ChangeFrequency;
	// Only a real change date: Google ignores lastmod when it moves with every deploy.
	lastModified?: Date;
	priority: number;
}

function entriesForPath(
	path: string,
	options: EntryOptions
): MetadataRoute.Sitemap {
	const { languages } = generateAlternates(path, routing.defaultLocale);
	return routing.locales.map((locale) => ({
		url: localizedUrl(path, locale),
		lastModified: options.lastModified,
		changeFrequency: options.changeFrequency,
		priority: options.priority,
		alternates: { languages },
	}));
}

export default function sitemap(): MetadataRoute.Sitemap {
	const staticPages: MetadataRoute.Sitemap = [
		...entriesForPath("/", {
			changeFrequency: "weekly",
			priority: 1,
		}),
		...entriesForPath("/blog", {
			changeFrequency: "weekly",
			priority: 0.8,
		}),
		...entriesForPath("/case-studies", {
			changeFrequency: "weekly",
			priority: 0.8,
		}),
		...entriesForPath("/services", {
			changeFrequency: "monthly",
			priority: 0.8,
		}),
		...entriesForPath("/faq", {
			changeFrequency: "monthly",
			priority: 0.6,
		}),
		...entriesForPath("/wp-health-report", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...entriesForPath("/tools", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...entriesForPath("/tools/robots-llms-generator", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...entriesForPath("/tools/ai-visibility-check", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...entriesForPath("/tools/project-scope", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...entriesForPath("/about", {
			changeFrequency: "monthly",
			priority: 0.5,
		}),
		...entriesForPath("/book", {
			changeFrequency: "monthly",
			priority: 0.8,
		}),
		...entriesForPath("/privacy", {
			changeFrequency: "yearly",
			priority: 0.3,
		}),
		...entriesForPath("/terms", {
			changeFrequency: "yearly",
			priority: 0.3,
		}),
		...entriesForPath("/imprint", {
			changeFrequency: "yearly",
			priority: 0.3,
		}),
	];

	const industryPages = [
		...entriesForPath("/industries", {
			changeFrequency: "monthly",
			priority: 0.7,
		}),
		...industries.flatMap((industry) =>
			entriesForPath(`/industries/${industry.slug}`, {
				changeFrequency: "monthly",
				priority: 0.7,
			})
		),
	];

	const servicePages = offerings.flatMap((offering) =>
		entriesForPath(`/services/${offering.slug}`, {
			changeFrequency: "monthly",
			priority: 0.8,
		})
	);

	const caseStudyPages = getCaseStudies("en").flatMap((cs) =>
		entriesForPath(`/case-studies/${cs.slug}`, {
			lastModified: new Date(cs.updated ?? cs.date),
			changeFrequency: "monthly",
			priority: 0.7,
		})
	);

	const blogPages = blogPosts.flatMap((post) =>
		entriesForPath(`/blog/${post.slug}`, {
			lastModified: new Date(post.updated ?? post.date),
			changeFrequency: "monthly",
			priority: 0.7,
		})
	);

	return [
		...staticPages,
		...servicePages,
		...industryPages,
		...caseStudyPages,
		...blogPages,
	];
}
