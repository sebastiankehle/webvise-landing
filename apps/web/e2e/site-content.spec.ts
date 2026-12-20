import { expect, test } from "@playwright/test";

const websitePattern = /websites?/i;

for (const prefix of ["", "/en"]) {
	test(`Homepage keeps the three service paths, individual services and customer voices on ${prefix || "/"}`, async ({
		page,
	}) => {
		await page.goto(prefix || "/");
		const main = page.getByRole("main");
		const headline = main.getByRole("heading", { level: 1 });
		await expect(headline).toBeVisible();
		await expect(headline).not.toContainText(websitePattern);
		for (const area of ["launch", "operate", "automate"]) {
			const group = main.locator(`#services-${area}`);
			await expect(
				group.locator(`a[href="${prefix}/services#${area}"]`)
			).toBeVisible();
			await expect(group.locator('a[href*="/services/"]')).toHaveCount(5);
		}
		for (const section of [
			"problem",
			"systems",
			"metrics",
			"mid-cta",
			"comparison",
			"engineer-led",
			"blog",
			"safeguards",
		]) {
			await expect(main.locator(`#${section}`)).toBeVisible();
		}
		const voices = main.locator("#voices");
		await expect(voices.locator("blockquote")).toHaveCount(8);
		await expect(voices.locator("figcaption img")).toHaveCount(8);
		await expect(
			voices.locator("figcaption > span > span:first-child")
		).toHaveText([
			"Joshua Kunisch",
			"Sebastian Kundoch",
			"Richard Heinbach",
			"Anna-Maria von Platen",
			"Felix von Rautenberg",
			"Philipp Berger",
			"Lennart Brauer",
			"Nick Liverman",
		]);
		await expect(voices).not.toContainText("luca");
		await expect(main.locator("#hero a[href$='/book']")).toHaveText(
			prefix ? "Book a project review" : "Ersteinschätzung buchen"
		);
		const profile = main.locator(`#hero a[href="${prefix}/about"]`);
		await expect(profile).toBeVisible();
		await expect(profile).toHaveText(
			prefix
				? "Sebastian Kehle · Design & Engineering"
				: "Sebastian Kehle · Design & Entwicklung"
		);
		await expect(main.locator("#hero .hw-tile:visible")).toHaveCount(5);
		for (const [area, project] of [
			["launch", "mpb-office"],
			["operate", "screencurve"],
			["automate", "vellkeep"],
		]) {
			await expect(
				main.locator(`#services-${area} img[src*="${project}"]`)
			).toBeVisible();
		}
	});

	test(`All eight portraits are reachable without automatic motion at ${prefix || "/"}`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto(prefix || "/");
		const slider = page.locator("#voices");
		const next = slider.getByRole("button", {
			name: prefix ? "Next testimonial" : "Nächste Stimme",
		});
		await slider.evaluate((section) =>
			section.scrollIntoView({ block: "start", behavior: "instant" })
		);
		await expect(slider.locator("figcaption img").first()).toBeInViewport();
		for (let index = 1; index < 8; index++) {
			await next.click();
			await expect(slider.locator("figcaption img").nth(index)).toBeInViewport({
				ratio: 0.95,
			});
		}
		await expect(next).toBeDisabled();
	});

	test(`About shows all six contact links on mobile at ${prefix}/about`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 360, height: 800 });
		await page.goto(`${prefix}/about`);
		for (const href of [
			"https://linkedin.com/in/sebastiankehle",
			"https://github.com/sebastiankehle",
			"https://x.com/sebastiankehle",
			"https://www.instagram.com/webvise.io",
			"mailto:sebastian.kehle@webvise.io",
			"https://sebastiankehle.com",
		]) {
			await expect(page.locator(`main a[href="${href}"]`)).toBeVisible();
		}
	});

	test(`Services link to the guide, the full scope and further reading on ${prefix}/services`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${prefix}/services`);
		for (const area of ["launch", "operate", "automate"]) {
			await expect(
				page.locator(`footer a[href="${prefix}/services#${area}"]`)
			).toBeVisible();
			await expect(
				page.locator(`main #${area} .group\\/scene`).first()
			).toBeVisible();
		}
		const slug = "client-portals-business-apps";
		const path = `${prefix}/services/${slug}`;
		await page.goto(`${prefix}/decks/${slug}`);
		await page.locator(`main a[href="${path}"]`).click();
		await expect(page.locator("#capabilities li")).toHaveCount(6);
		await expect(page.locator("#deliverables li")).toHaveCount(6);
		await page.locator('main a[href="#service-deck"]').click();
		await expect(
			page.locator("#service-deck input[type=email]")
		).toBeInViewport();
		await page
			.locator(`#faq a[href="${prefix}/blog/client-portal-development"]`)
			.click();
		await expect(
			page.locator(`article a[href="${path}"]`).last()
		).toBeVisible();
		await page.locator("main details summary").first().click();
		await expect(page.locator("main details nav a").first()).toBeVisible();
		await expect(
			page.locator(`#post-navigation a[href="${prefix}/blog"]`)
		).toBeVisible();
	});

	test(`Dashboard projects show the internal screens on ${prefix}/services/internal-tools-dashboards`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/services/internal-tools-dashboards`);
		const work = page.locator("#related-work");
		await expect(work.locator('img[src*="admin-dashboard"]')).toHaveCount(1);
		await expect(work.locator('img[src*="admin-portal"]')).toHaveCount(1);
	});

	test(`Case studies show the technology and link back to the portfolio on ${prefix}/case-studies`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/case-studies/screencurve`);
		await expect(page.locator("#case-study-build")).toContainText("TypeScript");
		await expect(page.locator("#case-study-build details")).toHaveCount(0);
		await expect(
			page.locator(`#related-case-studies a[href="${prefix}/case-studies"]`)
		).toBeVisible();
	});

	test(`Service illustrations match the work on ${prefix}/services`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(`${prefix}/services/ai-chatbots`);
		const example = page.locator("#approach");
		await expect(example.locator('img[src*="chatbot"]')).toHaveCount(1);
		await expect(
			example.locator('img[src*="admin-portal"],img[src*="references"]')
		).toHaveCount(0);
		await expect(page.locator("main")).toContainText(
			prefix ? "What do you build?" : "Welche Leistungen bieten Sie an?"
		);
		await page.goto(`${prefix}/services/ai-automation`);
		await expect(page.locator("main")).toContainText("180 m²");
		await expect(page.locator("#approach")).toContainText(
			prefix ? "An architect" : "ein Architekt"
		);
		await expect(
			page
				.locator('main a[href$="/case-studies/rautenberg-pitch-engine"]')
				.first()
		).toBeVisible();
	});
}

for (const locale of ["de", "en"]) {
	test(`${locale} presents MP as a single website without its portfolio grid`, async ({
		page,
	}) => {
		const prefix = locale === "de" ? "" : "/en";
		for (const path of [
			"/",
			"/industries/local-business",
			"/services/seo-geo",
			"/services/wordpress-migration",
			"/case-studies/maerkische-projekt-bau",
			"/lp/launch",
			"/lp/launch?utm_content=lokale_suche",
		]) {
			await page.goto(prefix + path);
			await expect(page.locator("main h1").first()).toBeVisible();
			await expect(
				page.locator(
					'img[src*="mpb-projects"], img[src*="mp-bau-construction"][src*="references.webp"]'
				)
			).toHaveCount(0);
			if (path.startsWith("/services/")) {
				await expect(
					page.locator(`#approach img[src*="mpb-office-${locale}"]`)
				).toHaveCount(1);
			}
		}
	});
}
