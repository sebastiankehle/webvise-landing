import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
	CASE_STUDY_COLLECTIONS,
	getCaseStudies,
	getCaseStudyBySlug,
	getConceptCaseStudies,
	getFeaturedCaseStudies,
	getRelatedCaseStudies,
} from "../data/case-studies";

const LOCALES = ["en", "de"] as const;

describe("case study content module", () => {
	it("validates and loads every locale", () => {
		for (const locale of LOCALES) {
			const caseStudies = getCaseStudies(locale);
			expect(caseStudies.length).toBeGreaterThan(0);
			expect(caseStudies.map((caseStudy) => caseStudy.slug)).toContain("relay");

			for (const caseStudy of caseStudies) {
				expect(caseStudy.title).toEqual(expect.any(String));
				expect(caseStudy.client).toEqual(expect.any(String));
				expect(caseStudy.date).toEqual(expect.any(String));
				expect(["client", "concept"]).toContain(caseStudy.kind);
			}
		}
	});

	it("opens the full website capture in the same language as the cover", () => {
		for (const locale of LOCALES) {
			const site = getCaseStudyBySlug("webvise", locale);
			expect(site?.fullPageImage).toContain(`fullpage-${locale}-`);
		}
		expect(getCaseStudyBySlug("morrow", "de")?.fullPageImage).toBe(
			getCaseStudyBySlug("morrow", "en")?.fullPageImage
		);
	});

	it("pairs each gallery screenshot with a caption and alternative text", () => {
		for (const locale of LOCALES) {
			for (const study of getCaseStudies(locale)) {
				if (study.images?.length) {
					expect(study.imageLabels).toHaveLength(study.images.length);
					expect(study.imageAlts).toHaveLength(study.images.length);
				}
			}
		}
	});

	it("lists the same features in both languages, with their screenshots", () => {
		const outline = (locale: string) =>
			getCaseStudies(locale).map(({ features, slug }) => [
				slug,
				features?.map((group) => [group.items.length, group.screenshot?.src]),
			]);
		expect(outline("de")).toEqual(outline("en"));
		for (const { features = [] } of getCaseStudies("en")) {
			for (const { screenshot } of features) {
				if (screenshot) {
					expect(existsSync(`public${screenshot.src}`)).toBe(true);
				}
			}
		}
	});

	it("preserves the featured collection order", () => {
		const featured = getFeaturedCaseStudies("en");
		expect(featured.map((caseStudy) => caseStudy.slug)).toEqual([
			...CASE_STUDY_COLLECTIONS.featured,
		]);
	});

	it("returns full featured CaseStudy objects", () => {
		const featured = getFeaturedCaseStudies("en");
		expect(featured[0]).toHaveProperty("title");
		expect(featured[0]).toHaveProperty("slug");
		expect(featured[0]).toHaveProperty("client");
	});

	it("keeps concept studies behind an explicit collection", () => {
		const conceptCaseStudies = getConceptCaseStudies("en");
		expect(conceptCaseStudies.map((caseStudy) => caseStudy.slug)).toEqual([
			...CASE_STUDY_COLLECTIONS.concept,
		]);
		expect(
			conceptCaseStudies.every((caseStudy) => caseStudy.kind === "concept")
		).toBe(true);
	});

	it("filters concept and client studies through the same interface", () => {
		const conceptSlugs = new Set<string>(CASE_STUDY_COLLECTIONS.concept);
		const concepts = getCaseStudies("en", { kind: "concept" });
		const clients = getCaseStudies("en", { kind: "client" });

		expect(concepts.map((caseStudy) => caseStudy.slug)).toEqual([
			...CASE_STUDY_COLLECTIONS.concept,
		]);
		expect(clients.some((caseStudy) => conceptSlugs.has(caseStudy.slug))).toBe(
			false
		);
	});

	it("keeps locale content local while preserving source metadata", () => {
		const relay = getCaseStudyBySlug("relay", "de");
		expect(relay).toMatchObject({
			client: "Relay",
			kind: "concept",
			slug: "relay",
		});
		expect(relay?.industry).toEqual("KI-Agenten / Service Operations");
	});

	it("prefers shared services, keeping editorial order for ties", () => {
		for (const locale of ["de", "en"]) {
			const studies = getCaseStudies(locale);
			for (const current of studies) {
				const related = getRelatedCaseStudies(current.slug, locale, 3);
				expect(related).toHaveLength(3);
				expect(related).not.toContainEqual(current);
				const candidates = studies.filter((item) => item.slug !== current.slug);
				const scores = candidates.map(
					(item) =>
						item.services.filter((service) =>
							current.services.includes(service)
						).length
				);
				const best = candidates[scores.indexOf(Math.max(...scores))];
				expect(related[0]).toEqual(best);
			}
		}
	});
});
