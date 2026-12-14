import { describe, expect, it, vi } from "vitest";
import { GET } from "../app/images/case-studies/preview/[image]/route";
import { getCaseStudies, getCaseStudyBySlug } from "../data/case-studies";

const env = vi.hoisted(() => ({ NODE_ENV: "production" }));
vi.mock("@webvise-app/env/server", () => ({ env }));

const slug = "young-leaders";
const internalViews = /teamer|dashboard/i;
function media(image: string) {
	return GET(new Request("http://localhost/"), {
		params: Promise.resolve({ image }),
	});
}

describe("private case study preview", () => {
	it("keeps the draft and its screenshots out of production", async () => {
		env.NODE_ENV = "production";
		for (const locale of ["de", "en"]) {
			expect(getCaseStudyBySlug(slug, locale)).toBeUndefined();
			expect(getCaseStudies(locale).some((item) => item.slug === slug)).toBe(
				false
			);
		}
		expect((await media("homepage.webp")).status).toBe(404);
	});

	it("loads the same feature inventory in both languages by direct URL only", () => {
		env.NODE_ENV = "development";
		const de = getCaseStudyBySlug(slug, "de");
		const en = getCaseStudyBySlug(slug, "en");
		expect(de?.title).not.toEqual(en?.title);
		expect(de?.images).toEqual(en?.images);
		expect(de?.features?.map((group) => group.items.length)).toEqual(
			en?.features?.map((group) => group.items.length)
		);
		for (const locale of ["de", "en"]) {
			expect(getCaseStudies(locale).some((item) => item.slug === slug)).toBe(
				false
			);
			const study = getCaseStudyBySlug(slug, locale);
			expect(study?.images).toHaveLength(3);
			expect(study?.features).toHaveLength(18);
			expect(new Set(study?.features?.map((group) => group.title)).size).toBe(
				18
			);
			expect(study?.features?.every((group) => group.items.length === 3)).toBe(
				true
			);
			expect(study?.excerpt.startsWith("webvise ")).toBe(true);
			expect(study?.excerpt).toContain("young leaders");
			expect(study?.imageLabels?.join(" ")).not.toMatch(internalViews);

			expect(study?.challenge.split("\n\n")).toHaveLength(3);
			expect(study?.solution.split("\n\n")).toHaveLength(3);
			expect(Object.values(study?.techStack ?? {}).join(" ")).toContain(
				"OpenRouter"
			);
			expect(study?.imageAlts?.length).toBe(study?.images?.length);
			expect(study?.imageLabels?.length).toBe(study?.images?.length);
			expect(study?.liveUrl).toBeUndefined();
		}
	});

	it("identifies the work in progress and its scope in both languages", () => {
		env.NODE_ENV = "development";
		for (const locale of ["de", "en"]) {
			const study = getCaseStudyBySlug(slug, locale);
			expect(study?.deliveryTime).toBe(
				locale === "de" ? "In Entwicklung" : "In progress"
			);
			expect(study?.solution).toContain(
				locale === "de" ? "Bahngutschein" : "rail voucher"
			);
			expect(study?.metrics?.[1].label).toContain(
				locale === "de" ? "KI" : "AI"
			);
			expect(study?.metrics?.at(-1)?.label).toContain(
				locale === "de"
					? "App, Datenbank und Dateispeicher"
					: "app, database and file storage"
			);
			expect(study?.location).toBe(
				locale === "de" ? "Berlin, Deutschland" : "Berlin, Germany"
			);
			expect(study?.metrics?.map(({ value }) => value)).toEqual([
				String(study?.features?.length),
				"7",
				locale === "de" ? "100\u00a0%" : "100%",
			]);
		}
	});

	it("only serves the curated screenshots in development", async () => {
		env.NODE_ENV = "development";
		const study = getCaseStudyBySlug(slug, "de");
		const lead = ["homepage.webp", "opportunities.webp", "timetable.webp"];
		const details = [
			"participant-plan.webp",
			"travel-grant.webp",
			"event-catalogue.webp",
			"application-steps.webp",
		];
		const names = [...lead, ...details];
		expect(study?.images?.map((src) => src.split("?")[0])).toEqual(
			lead.map((name) => `/images/case-studies/preview/${name}`)
		);
		for (const locale of ["de", "en"]) {
			const groups = getCaseStudyBySlug(slug, locale)?.features ?? [];
			const images = groups.flatMap((group) => group.screenshot ?? []);
			expect(images.map((image) => image.src)).toEqual(
				details.map((name) => `/images/case-studies/preview/${name}`)
			);
			for (const image of images) {
				expect(`${image.label} ${image.alt}`).not.toMatch(internalViews);
			}
		}
		for (const name of names) {
			const image = await media(name);
			expect(image.headers.get("content-type")).toBe("image/webp");
		}
		env.NODE_ENV = "production";
		for (const name of names) {
			expect((await media(name)).status).toBe(404);
		}
		env.NODE_ENV = "development";
		for (const name of [
			"interview.webp",
			"radio.webp",
			"social.webp",
			"formats.webp",
			"journey.webp",
			"landing.webp",
			"signin.webp",
			"topics.webp",
			"calendar.webp",
			"applications.webp",
			"assignments.webp",
			"rooms.webp",
			"analysis.webp",
			"dashboard.webp",
			"events.webp",
			"forms.webp",
			"fees.webp",
			"stations.webp",
			"volunteers.webp",
			"speakers.webp",
			"contracts.webp",
			"schools.webp",
			"mailing.webp",
			"messages.webp",
			"survey.webp",
			"audit.webp",
			"en.json",
			"reel-de.mp4",
			"../dashboard.webp",
		]) {
			expect((await media(name)).status).toBe(404);
		}
	});
});
