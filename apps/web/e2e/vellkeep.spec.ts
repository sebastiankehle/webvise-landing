import { expect, test } from "@playwright/test";

const examples = [
	{
		path: "/case-studies/vellkeep",
		label: "Die Entscheidung zum Projektstart",
		next: "Nächste Karte",
		note: "Projektnotiz",
		width: 390,
	},
	{
		path: "/en/case-studies/vellkeep",
		label: "The launch decision",
		next: "Next card",
		note: "Project note",
		width: 1440,
	},
];

for (const { path, label, next, note, width } of examples) {
	test(`Vellkeep links an answer to its source at ${path}`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 900 });
		const reduced = width === 390;
		await page.emulateMedia({
			reducedMotion: reduced ? "reduce" : "no-preference",
		});
		await page.goto(path);
		// The cards load once their section comes near.
		await page.locator("#signature").scrollIntoViewIfNeeded();
		const folder = page.getByRole("group", { name: label });
		const selected = folder.getByRole("button", { pressed: true });
		const announcement = folder.locator('[aria-live="polite"]');
		await expect(announcement).toContainText("Claude");
		await expect(folder.locator(".vk-deck")).toHaveAttribute(
			"data-open",
			"true"
		);
		const card = folder.locator(".vk-sheet").first();
		if (reduced) {
			await expect(card).toHaveCSS("transition-duration", "0s");
		} else {
			await expect(card).not.toHaveCSS("transition-duration", "0s");
		}
		await folder.getByRole("button", { name: next }).press("Enter");
		await expect(selected).toContainText(note);
		await expect(announcement).toContainText("Obsidian");
		await folder.getByRole("button", { name: "Original" }).press("Enter");
		await expect(announcement).toContainText("Slack");
		await expect(announcement).toContainText("Jules");
		await folder.getByRole("button", { name: next }).press("Enter");
		await expect(announcement).toContainText("Claude");
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth)
		).toBeLessThanOrEqual(width);
	});
}
