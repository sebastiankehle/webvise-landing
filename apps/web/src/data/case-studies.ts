import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { env } from "@webvise-app/env/server";
import { z } from "zod";

import { versioned } from "@/data/asset-version";

export const CASE_STUDY_COLLECTIONS = {
	featured: [
		"maerkische-projekt-bau",
		"screencurve",
		"finanzierungszertifikat",
		"rautenberg-pitch-engine",
	],
	concept: ["vellkeep", "relay", "keel", "kernspan", "morrow"],
} as const;

const CASE_STUDY_ORDER = [
	"maerkische-projekt-bau",
	"screencurve",
	"finanzierungszertifikat",
	"rautenberg-pitch-engine",
	"old-world-labs",
	"hyyve",
	"von-platen-coaching",
	"webvise",
	"vellkeep",
	"relay",
	"keel",
	"kernspan",
	"morrow",
] as const;

export type CaseStudyCollection = keyof typeof CASE_STUDY_COLLECTIONS;
export type CaseStudyKind = "client" | "concept";

export interface CaseStudyMeta {
	/** The composed picture for a 2:1 project card; falls back to `coverImage`. */
	cardImage?: string;
	client: string;
	coverImage?: string;
	date: string;
	deliveryTime?: string;
	fullPageImage?: string;
	images?: string[];
	industry: string;
	kind: CaseStudyKind;
	liveUrl?: string;
	location?: string;
	/** The menu's preview, where the card picture would crop badly; falls back
	 * to `cardImage`. */
	menuImage?: string;
	services: string[];
	/** The picture a share card draws (2400 × 1260); falls back to
	 * `coverImage`. */
	shareImage?: string;
	slug: string;
}

export interface CaseStudyMetric {
	label: string;
	value: string;
}

/** The one thing that makes a project memorable, told on its detail page. */
export interface CaseStudySignature {
	body: string;
	title: string;
}

const featureGroupSchema = z.object({
	screenshot: z
		.object({
			src: z.string().min(1),
			alt: z.string().min(1),
			label: z.string().min(1),
		})
		.optional(),
	title: z.string().min(1),
	items: z.array(z.string().min(1)).min(1),
});

export interface CaseStudyContent {
	challenge: string;
	excerpt: string;
	features?: z.infer<typeof featureGroupSchema>[];
	/** Alt texts for `images`, in the same order. */
	imageAlts?: string[];
	/** Which view each of `images` shows, in the same order: a label under a
	 * gallery picture, or the line under a tile. */
	imageLabels?: string[];
	liveUrlLabel?: string;
	metrics?: CaseStudyMetric[];
	results?: string[];
	/** The share card's alt text, with the credit a still needs. */
	shareImageAlt?: string;
	signature?: CaseStudySignature;
	solution: string;
	/** One line for cards: what was built and why it stands out. */
	techStack: string[] | Record<string, string>;
	testimonial: {
		quote: string;
		author: string;
		role: string;
	} | null;
	title: string;
}

export interface CaseStudy extends CaseStudyMeta, CaseStudyContent {}

const caseStudyMetricSchema = z.object({
	label: z.string().min(1),
	value: z.string().min(1),
});

const caseStudyTestimonialSchema = z
	.object({
		quote: z.string().min(1),
		author: z.string().min(1),
		role: z.string().min(1),
	})
	.nullable();

const caseStudyContentSchema = z.object({
	challenge: z.string().min(1),
	excerpt: z.string().min(1),
	features: z.array(featureGroupSchema).min(1).optional(),
	imageAlts: z.array(z.string().min(1)).optional(),
	imageLabels: z.array(z.string().min(1)).optional(),
	liveUrlLabel: z.string().min(1).optional(),
	metrics: z.array(caseStudyMetricSchema).optional(),
	results: z.array(z.string().min(1)).optional(),
	shareImageAlt: z.string().min(1).optional(),
	signature: z
		.object({ body: z.string().min(1), title: z.string().min(1) })
		.optional(),
	solution: z.string().min(1),
	techStack: z.union([
		z.array(z.string().min(1)),
		z.record(z.string().min(1), z.string().min(1)),
	]),
	testimonial: caseStudyTestimonialSchema,
	title: z.string().min(1),
});

const localizedCaseStudyFileSchema = caseStudyContentSchema
	.extend({
		// Pictures of a product shown in this locale's own interface
		cardImage: z.string().min(1).optional(),
		coverImage: z.string().min(1).optional(),
		deliveryTime: z.string().min(1).optional(),
		fullPageImage: z.string().min(1).optional(),
		images: z.array(z.string().min(1)).optional(),
		industry: z.string().min(1).optional(),
		location: z.string().min(1).optional(),
		menuImage: z.string().min(1).optional(),
		shareImage: z.string().min(1).optional(),
	})
	.passthrough();

const sourceCaseStudyFileSchema = caseStudyContentSchema
	.extend({
		cardImage: z.string().min(1).optional(),
		client: z.string().min(1),
		coverImage: z.string().min(1).optional(),
		date: z
			.string()
			.min(1)
			.refine((value) => !Number.isNaN(Date.parse(value)), {
				message: "Expected a parseable date",
			}),
		deliveryTime: z.string().min(1).optional(),
		fullPageImage: z.string().min(1).optional(),
		images: z.array(z.string().min(1)).optional(),
		industry: z.string().min(1),
		liveUrl: z.string().min(1).optional(),
		location: z.string().min(1).optional(),
		menuImage: z.string().min(1).optional(),
		services: z.array(z.string().min(1)),
		shareImage: z.string().min(1).optional(),
	})
	.strict();

type SourceCaseStudyFile = z.infer<typeof sourceCaseStudyFileSchema>;
type LocalizedCaseStudyFile = z.infer<typeof localizedCaseStudyFileSchema>;
type CaseStudyFile = SourceCaseStudyFile | LocalizedCaseStudyFile;

interface CaseStudyQuery {
	kind?: CaseStudyKind;
}

const contentDir = join(process.cwd(), "content/case-studies");

const isDev = process.env.NODE_ENV !== "production";
const cache = new Map<string, CaseStudyFile>();
const conceptCaseStudySlugs = new Set<string>(CASE_STUDY_COLLECTIONS.concept);

function cacheKey(slug: string, locale: string): string {
	return `${slug}:${locale}`;
}

function formatContentError(
	slug: string,
	locale: string,
	error: z.ZodError
): string {
	const details = error.issues
		.map((issue) => {
			const path = issue.path.length > 0 ? issue.path.join(".") : "root";
			return `${path}: ${issue.message}`;
		})
		.join("; ");
	return `Invalid case study content "${slug}/${locale}.json": ${details}`;
}

function readFile<T extends CaseStudyFile>(
	slug: string,
	locale: string,
	schema: z.ZodType<T>
): T | null {
	const key = cacheKey(slug, locale);
	if (!isDev) {
		const cached = cache.get(key) as T | undefined;
		if (cached) {
			return cached;
		}
	}

	// Drafts are reachable only by direct URL in development. Listings, the
	// sitemap and the assistant always enumerate the published directory.
	const directory =
		env.NODE_ENV === "development" && slug === "young-leaders"
			? join(process.cwd(), "content/case-study-previews")
			: contentDir;
	const filePath = join(directory, slug, `${locale}.json`);
	if (!existsSync(filePath)) {
		return null;
	}

	const data = JSON.parse(readFileSync(filePath, "utf-8"));
	const parsed = schema.safeParse(data);
	if (!parsed.success) {
		throw new Error(formatContentError(slug, locale, parsed.error));
	}
	if (!isDev) {
		cache.set(key, parsed.data);
	}
	return parsed.data;
}

function getEnglishFile(slug: string): SourceCaseStudyFile | null {
	return readFile(slug, "en", sourceCaseStudyFileSchema);
}

function getLocalizedFile(
	slug: string,
	locale: string
): LocalizedCaseStudyFile | null {
	return readFile(slug, locale, localizedCaseStudyFileSchema);
}

function getSlugs(): string[] {
	if (!existsSync(contentDir)) {
		return [];
	}
	return readdirSync(contentDir)
		.filter((entry) => {
			const entryPath = join(contentDir, entry);
			return (
				statSync(entryPath).isDirectory() &&
				existsSync(join(entryPath, "en.json"))
			);
		})
		.sort((a, b) => a.localeCompare(b));
}

function getCaseStudyKind(slug: string): CaseStudyKind {
	return conceptCaseStudySlugs.has(slug) ? "concept" : "client";
}

function isCaseStudy(value: CaseStudy | undefined): value is CaseStudy {
	return value !== undefined;
}

function byMostRecentDate(a: CaseStudy, b: CaseStudy): number {
	return new Date(b.date).getTime() - new Date(a.date).getTime();
}

function byEditorialOrder(a: CaseStudy, b: CaseStudy): number {
	const aIndex = CASE_STUDY_ORDER.indexOf(
		a.slug as (typeof CASE_STUDY_ORDER)[number]
	);
	const bIndex = CASE_STUDY_ORDER.indexOf(
		b.slug as (typeof CASE_STUDY_ORDER)[number]
	);

	if (aIndex !== -1 && bIndex !== -1) {
		return aIndex - bIndex;
	}
	if (aIndex !== -1) {
		return -1;
	}
	if (bIndex !== -1) {
		return 1;
	}

	return byMostRecentDate(a, b);
}

function toCaseStudy(slug: string, locale: string): CaseStudy | null {
	const enFile = getEnglishFile(slug);
	if (!enFile) {
		return null;
	}

	const localeFile = locale === "en" ? null : getLocalizedFile(slug, locale);
	const content = localeFile ?? enFile;
	const images = localeFile?.images ?? enFile.images;
	const picture = (path: string | undefined) => path && versioned(path);

	return {
		slug,
		kind: getCaseStudyKind(slug),
		client: enFile.client,
		industry: localeFile?.industry ?? enFile.industry,
		services: [...enFile.services],
		date: enFile.date,
		cardImage: picture(localeFile?.cardImage ?? enFile.cardImage),
		coverImage: picture(localeFile?.coverImage ?? enFile.coverImage),
		menuImage: picture(localeFile?.menuImage ?? enFile.menuImage),
		shareImage: picture(localeFile?.shareImage ?? enFile.shareImage),
		images: images ? images.map(versioned) : undefined,
		imageAlts: content.imageAlts ? [...content.imageAlts] : undefined,
		imageLabels: content.imageLabels ? [...content.imageLabels] : undefined,
		shareImageAlt: content.shareImageAlt,
		fullPageImage: localeFile?.fullPageImage ?? enFile.fullPageImage,
		location: localeFile?.location ?? enFile.location,
		deliveryTime: localeFile?.deliveryTime ?? enFile.deliveryTime,
		liveUrl: enFile.liveUrl,
		title: content.title,
		excerpt: content.excerpt,
		features: content.features,
		challenge: content.challenge,
		solution: content.solution,
		results: content.results ? [...content.results] : undefined,
		metrics: content.metrics
			? content.metrics.map((metric) => ({ ...metric }))
			: undefined,
		signature: content.signature,
		techStack: content.techStack,
		testimonial: content.testimonial,
		liveUrlLabel: content.liveUrlLabel,
	};
}

export function getCaseStudies(
	locale: string,
	query: CaseStudyQuery = {}
): CaseStudy[] {
	const caseStudies = getSlugs()
		.map((slug) => toCaseStudy(slug, locale))
		.filter((cs): cs is CaseStudy => cs !== null)
		.sort(byEditorialOrder);

	if (query.kind) {
		return caseStudies.filter((caseStudy) => caseStudy.kind === query.kind);
	}

	return caseStudies;
}

/** One of a project's screens with its text for screen readers: the picture at
 * `index`, or the cover without one. */
export function caseStudyScreen(
	{ client, coverImage, imageAlts, images, title }: CaseStudy,
	index?: number
) {
	const src = index === undefined ? coverImage : images?.[index];
	const alt = index === undefined ? undefined : imageAlts?.[index];
	return src ? { alt: alt ?? `${client}: ${title}`, src } : undefined;
}

export function getCaseStudyBySlug(
	slug: string,
	locale: string
): CaseStudy | undefined {
	return toCaseStudy(slug, locale) ?? undefined;
}

export function getCaseStudyCollection(
	locale: string,
	collection: CaseStudyCollection
): CaseStudy[] {
	const caseStudiesBySlug = new Map(
		getCaseStudies(locale).map((caseStudy) => [caseStudy.slug, caseStudy])
	);
	return CASE_STUDY_COLLECTIONS[collection]
		.map((slug) => caseStudiesBySlug.get(slug))
		.filter(isCaseStudy);
}

export function getConceptCaseStudies(locale: string): CaseStudy[] {
	return getCaseStudyCollection(locale, "concept");
}

export function getFeaturedCaseStudies(locale: string): CaseStudy[] {
	return getCaseStudyCollection(locale, "featured");
}

export function getRelatedCaseStudies(
	slug: string,
	locale: string,
	limit = 2
): CaseStudy[] {
	const projects = getCaseStudies(locale);
	const services = new Set(
		projects.find((project) => project.slug === slug)?.services
	);
	const shared = (project: CaseStudy) =>
		project.services.filter((service) => services.has(service)).length;
	// Keep the editorial order when two projects have the same overlap.
	return projects
		.filter((project) => project.slug !== slug)
		.sort((a, b) => shared(b) - shared(a))
		.slice(0, Math.max(0, limit));
}
