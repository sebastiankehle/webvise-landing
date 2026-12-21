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
		expect(
			await chat.evaluate((el) => el.getBoundingClientRect().bottom)
		).toBeLessThanOrEqual(64);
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
}
