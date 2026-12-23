import { expect, test } from "@playwright/test";

const nonEmptyName = /\S/;

test.use({ hasTouch: true });
test.beforeEach(async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.addInitScript(() =>
		localStorage.setItem(
			"webvise-consent-v1",
			JSON.stringify({ choice: "denied" })
		)
	);
});

for (const lang of ["de", "en"]) {
	const prefix = lang === "de" ? "" : "/en";
	test(`${lang} mobile menu keeps the language switch and all links reachable`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 320, height: 568 });
		await page.goto(prefix || "/");
		const chat = page.locator("[data-chat-launcher]");
		const menu = page.getByRole("button", {
			name: lang === "de" ? "Menü öffnen" : "Open menu",
		});
		await expect(chat).toBeVisible();
		// In the corner at the bottom, not in the header
		expect(
			await chat.evaluate((el) => {
				const { bottom, right } = el.getBoundingClientRect();
				return [innerHeight - bottom, document.body.clientWidth - right];
			})
		).toEqual([16, 16]);
		await menu.click();
		const languages = page.locator("#lang-mobile");
		await expect(languages.locator("a")).toHaveCount(2);
		await expect(chat).toBeHidden();
		for (const width of [320, 390]) {
			await page.setViewportSize({ width, height: 568 });
			await languages.evaluate((el) =>
				el.scrollIntoView({ block: "end", behavior: "instant" })
			);
			await expect(languages).toBeInViewport({ ratio: 1 });
			const panel = page.locator("header nav:has(#lang-mobile)");
			expect(
				await panel.evaluate((el) => el.scrollWidth - el.clientWidth)
			).toBe(0);
		}
		await page.keyboard.press("Escape");
		await expect(chat).toBeVisible();
	});
	test(`${lang} narrow layouts fit their columns, including page links`, async ({
		page,
	}) => {
		for (const [route, width, selector] of [
			["/blog?page=2", 320, "main nav:has(ol)"],
			["/case-studies/morrow", 320, "main dl dd"],
			["/tools/robots-llms-generator", 320, "#robots-txt h2, #llms-txt h2"],
			["/brand", 768, "#meaning dd"],
			["/about", 1024, 'main a[href*="credly"]'],
		] as const) {
			await page.setViewportSize({ width, height: 800 });
			await page.goto(prefix + route);
			await page.evaluate(() => document.fonts.ready);
			const blocks = page.locator(selector);
			await expect(blocks.first()).toBeVisible();
			expect(
				await blocks.evaluateAll((items) =>
					items.every((el) => {
						const { left, right } = el.getBoundingClientRect();
						return (
							left >= 0 &&
							right <= innerWidth &&
							el.scrollWidth <= el.clientWidth + 1
						);
					})
				),
				route
			).toBe(true);
			if (route.startsWith("/blog")) {
				for (const link of await blocks.locator("a").all()) {
					await expect(link).toHaveAccessibleName(nonEmptyName);
				}
			}
		}
	});
	test(`${lang} campaign header has room for the shortcut and tablet content aligns`, async ({
		page,
	}) => {
		for (const offer of ["launch", "operate", "automate"]) {
			await page.setViewportSize({ width: 820, height: 1024 });
			await page.goto(`${prefix}/lp/${offer}`);
			await expect(page.locator("#request-email")).toBeEnabled();
			const edges = await page
				.locator("#concept h1, #outcome, #terms > div > div")
				.evaluateAll((items) =>
					items.map((el) => el.getBoundingClientRect().left)
				);
			expect(edges).toEqual([edges[0], edges[0], edges[0]]);
			await page.setViewportSize({ width: 320, height: 568 });
			await page
				.locator("#process")
				.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
			const shortcut = page.locator("#campaign-actions button");
			await expect(shortcut).toBeVisible();
			const logo = await page.locator("header a svg").first().boundingBox();
			const button = await shortcut.boundingBox();
			expect(
				logo && button && button.x - logo.x - logo.width
			).toBeGreaterThanOrEqual(12);
		}
	});

	test(`${lang} the funnel keeps an email draft when reopening cookie choices`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 320, height: 568 });
		for (const offer of ["launch", "operate", "automate"]) {
			await page.goto(`${prefix}/lp/${offer}`);
			const email = page.locator("#request-email");
			await email.fill("draft@example.org");
			await page.locator("footer button[aria-haspopup=dialog]").tap();
			const notice = page.getByRole("dialog");
			await expect(notice).toBeInViewport({ ratio: 0.99 });
			await notice.getByRole("button").first().tap();
			await expect(notice).toBeHidden();
			await expect(email).toHaveValue("draft@example.org");
			await page.locator("#request button").tap();
			await expect(email).toBeFocused();
			await page.setViewportSize({ width: 320, height: 300 });
			await email.fill("invalid");
			await page.locator("main form button[type=submit]").tap();
			await expect(page.locator("#request-error")).toBeInViewport({
				ratio: 0.99,
			});
			await expect(email).toBeInViewport({ ratio: 0.99 });
			await page.setViewportSize({ width: 320, height: 568 });
		}
	});
}
test("the chat stays usable with a short keyboard viewport and after rotation", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/en");
	const launcher = page.locator("[data-chat-launcher]");
	await launcher.tap();
	const panel = page.locator("#webvise-chat-widget");
	await expect(panel).toBeFocused();
	const controls = panel.getByRole("button");
	await page.setViewportSize({ width: 320, height: 280 });
	for (const index of [4, 1]) {
		const item = controls.nth(index);
		await item.scrollIntoViewIfNeeded();
		await item.tap({ trial: true });
	}
	await page.setViewportSize({ width: 844, height: 390 });
	await expect(launcher).toBeHidden();
	await expect(panel).toHaveCSS("width", "844px");
	await controls.first().tap();
	await expect(panel).toBeHidden();
	await expect(launcher).toBeVisible();
});

test("gallery enlargement makes a phone screenshot readable and resets on close", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto("/en/case-studies/morrow");
	const tile = page.locator("main button.cursor-zoom-in").last();
	await tile.tap();
	const dialog = page.getByRole("dialog");
	const photo = dialog.locator("img");
	const zoom = dialog.getByRole("button", { name: "Expand image" });
	await zoom.tap();
	await expect
		.poll(() => photo.evaluate((image) => image.clientWidth))
		.toBeGreaterThan(750);
	await page.locator('[data-slot="dialog-close"]').tap();
	await tile.tap();
	await expect(zoom).toBeVisible();
	await expect
		.poll(() => photo.evaluate((image) => image.clientWidth))
		.toBeLessThanOrEqual(375);
});

test("blocked clipboard leaves a selectable link on the article", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.addInitScript(() =>
		Object.defineProperty(navigator, "clipboard", { value: undefined })
	);
	await page.goto("/en/blog/agents-md-production-template");
	await page.getByRole("button", { name: "Copy link", exact: true }).tap();
	const manual = page.locator("main [role=status] span.select-all");
	await expect(manual).toContainText("/en/blog/agents-md-production-template");
	await expect(manual).toHaveCSS("user-select", "all");
});

test("the next estimator question starts below the mobile header", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/tools/project-scope");
	const form = page.locator("#project-scope form");
	await form.locator("label").first().tap();
	await form.locator("button[type=submit]").tap();
	const heading = page.locator("#scope-question-size");
	await expect(heading).toBeFocused();
	await expect(heading).toBeInViewport({ ratio: 1 });
	await expect
		.poll(() => heading.evaluate((n) => n.getBoundingClientRect().top))
		.toBeGreaterThanOrEqual(64);
});

test("testimonial arrows visit each card in both directions on a narrow phone", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 680 });
	await page.goto("/");
	const voices = page.locator("#voices");
	const controls = voices.locator(".voice-step button");
	const slides = voices.locator(".voice-slide");
	const length = await slides.count();
	await expect(controls.first()).toBeDisabled();
	for (const direction of [1, -1]) {
		const arrow = direction === 1 ? controls.last() : controls.first();
		for (let i = 1; i < length; i++) {
			await arrow.tap();
			const slide = slides.nth(direction === 1 ? i : length - 1 - i);
			await expect
				.poll(() =>
					slide.evaluate((el) =>
						Math.abs(
							el.getBoundingClientRect().left -
								(el.parentElement?.getBoundingClientRect().left ?? 0)
						)
					)
				)
				.toBeLessThan(20);
		}
		await expect(arrow).toBeDisabled();
	}
});

test("the grid grows on a very wide window and holds the damper and the campaign headline", async ({
	page,
}) => {
	for (const [width, site] of [
		[1440, 1320],
		[2560, 1576],
		[3440, 1720],
	]) {
		await page.setViewportSize({ width, height: 1200 });
		await page.goto("/");
		const box = (selector: string) =>
			page
				.locator(selector)
				.first()
				.evaluate((el) => {
					const { left, right } = el.getBoundingClientRect();
					return { left, right };
				});
		const bar = await box("header .mx-auto");
		expect(bar.right - bar.left).toBe(site);
		const damper = await box("#engineer-led .cs-part");
		expect(damper.right).toBeCloseTo(bar.right - 24, 0);
		await page.goto("/lp/launch");
		const logo = await box("header a");
		expect((await box("#concept h1")).left).toBeCloseTo(logo.left, 0);
	}
});

test("the opening pictures end with the grid", async ({ page }) => {
	for (const path of [
		"/case-studies/maerkische-projekt-bau",
		"/services/landing-pages",
		"/services/ai-automation",
		"/industries/construction-real-estate",
	]) {
		await page.goto(path);
		for (const width of [1024, 1440, 2560, 3440]) {
			await page.setViewportSize({ width, height: 1200 });
			const past = await page.evaluate(() => {
				const right = (el: Element) => el.getBoundingClientRect().right;
				const grid = document.querySelector("header .mx-auto") as Element;
				const picture = document.querySelector("#opening > :last-child");
				return (
					Math.max(...Array.from(picture?.children ?? [], right)) -
					(right(grid) - 24)
				);
			});
			expect(Math.abs(past), `${path} at ${width}`).toBeLessThan(1.5);
		}
	}
});
