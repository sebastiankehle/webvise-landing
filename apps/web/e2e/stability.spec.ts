import { expect, test } from "@playwright/test";

test("the hero artwork keeps its dimensions while the pictures load", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");
	const sizes = await page.locator(".hw-plane").evaluate((plane) => {
		const first = plane.children[0];
		const measure = () => [first.clientWidth, plane.clientHeight];
		const full = measure();
		// Reproduce a partial HTML response before the last pictures arrive.
		const rest = Array.from(plane.children).slice(1);
		for (const column of rest) {
			column.remove();
		}
		const partial = measure();
		plane.append(...rest);
		return { full, partial };
	});
	expect(sizes.partial).toEqual(sizes.full);
});

test("the homepage collage stays still and has no playback controls", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		await page.goto("/");
		const hero = page.locator("#hero");
		await expect(hero.locator(".hw-tile:visible")).toHaveCount(
			width === 390 ? 3 : 5
		);
		await expect(hero.locator("video, button")).toHaveCount(0);
		const motions = await hero
			.locator(".hw")
			.evaluate(
				(wall) => wall.parentElement?.getAnimations({ subtree: true }).length
			);
		expect(motions).toBe(0);
	}
});

test("the report button keeps its width during submission", async ({
	page,
}) => {
	const { promise: pending, resolve: finish } = Promise.withResolvers<void>();
	await page.route("**/api/trpc/**", async (route) => {
		await pending;
		await route.fulfill({ json: [{ result: { data: { success: true } } }] });
	});
	await page.goto("/decks/landing-pages");
	const form = page.locator("main form");
	const submit = form.locator('button[type="submit"]');
	await form.locator('input[type="email"]').fill("reader@example.org");
	const width = await submit.evaluate((button) => button.clientWidth);
	await submit.click();
	try {
		await expect(submit).toBeDisabled();
		expect(await submit.evaluate((button) => button.clientWidth)).toEqual(
			width
		);
	} finally {
		finish();
	}
	await expect(form).toHaveCount(0);
});
