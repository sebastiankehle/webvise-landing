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

	test(`Menu previews show whole pages on ${path}`, async ({ page }) => {
		await page.goto(path);
		for (const menu of ["work", "industries"]) {
			await expect(async () => {
				await page.locator(`header button[aria-controls$="-${menu}"]`).click();
				await expect(page.locator(`header [id$="-${menu}"]`)).toBeVisible({
					timeout: 500,
				});
			}).toPass();
			const panel = page.locator(`header [id$="-${menu}"]`);
			const links = panel.locator(
				`a[href*="/${menu === "work" ? "case-studies" : menu}/"]`
			);
			for (const link of await links.all()) {
				await link.hover();
				const picture = panel.locator("span > img");
				if ((await picture.count()) === 0) {
					continue;
				}
				// A page may run on below its window, never past its sides
				await expect
					.poll(() =>
						picture.evaluate(
							(img: HTMLImageElement) =>
								img.naturalWidth > 0 &&
								img.naturalWidth / img.naturalHeight <=
									(img.clientWidth / img.clientHeight) * 1.03
						)
					)
					.toBe(true);
			}
		}
	});
}
