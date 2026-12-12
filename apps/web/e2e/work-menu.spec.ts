import { expect, test } from "@playwright/test";

for (const path of ["/", "/en"]) {
	test(`Work menu titles and subtitles fit at the desktop breakpoint on ${path}`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 1024, height: 768 });
		await page.goto(path);
		await page.locator('header button[aria-controls$="-work"]').click();
		const panel = page.locator('header [id$="-work"]');
		await expect(panel).toBeVisible();
		const lines = panel.locator('a[href*="/case-studies/"] > span');
		await expect(lines).toHaveCount(16);

		const overflow = await lines.evaluateAll(async (elements) => {
			await document.fonts.ready;
			return elements
				.filter(
					(el) =>
						el.scrollWidth > el.clientWidth ||
						el.scrollHeight > Number.parseFloat(getComputedStyle(el).lineHeight)
				)
				.map((el) => el.textContent);
		});
		expect(overflow).toEqual([]);
	});
}
