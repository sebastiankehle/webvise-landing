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

test("the homepage collage comes to rest and has no playback controls", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		await page.goto("/");
		const hero = page.locator("#hero");
		await expect(hero.locator(".hw-tile:visible")).toHaveCount(
			width === 390 ? 5 : 7
		);
		await expect(hero.locator("video, button")).toHaveCount(0);
		// The tiles arrive once; nothing in the hero moves after that
		await expect
			.poll(() =>
				hero
					.locator(".hw")
					.evaluate(
						(wall) =>
							wall.parentElement
								?.getAnimations({ subtree: true })
								.filter((motion) => motion.playState === "running").length
					)
			)
			.toBe(0);
	}
});

test("mobile illustrations finish without controls and center the webvise mark", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	for (const [url, width] of [
		["/", 320],
		["/en", 390],
	] as const) {
		await page.setViewportSize({ width, height: 844 });
		await page.goto(url);
		const diagram = page.locator("#systems div[role=img]");
		await expect(diagram.locator("animate")).toHaveCount(10);
		await expect(
			diagram.locator("animate[repeatCount=indefinite]")
		).toHaveCount(0);
		await expect(page.locator("#systems button, #metrics button")).toHaveCount(
			0
		);
		const mark = await diagram.locator("svg.text-white").boundingBox();
		const frame = await diagram.boundingBox();
		if (!(mark && frame)) {
			throw new Error("Missing systems diagram");
		}
		expect(
			Math.abs(mark.x + mark.width / 2 - frame.x - frame.width / 2)
		).toBeLessThan(1);
		expect(
			Math.abs(mark.y + mark.height / 2 - frame.y - frame.height / 2)
		).toBeLessThan(1);
		await page
			.locator("#metrics [data-kind=projects]")
			.scrollIntoViewIfNeeded();
		const images = page.locator("#metrics [data-kind=projects] img");
		await expect(images.nth(2)).toHaveCSS("opacity", "1", { timeout: 9000 });
	}
});

test("desktop scene controls follow the motion preference", async ({
	page,
}) => {
	await page.goto("/en");
	const pause = page
		.locator("#systems")
		.getByRole("button", { name: "Pause animation" });
	await pause.click();
	const beam = page.locator("#systems svg:has(animate)").first();
	await expect
		.poll(() => beam.evaluate((svg: SVGSVGElement) => svg.animationsPaused()))
		.toBe(true);
	await page
		.locator("#systems")
		.getByRole("button", { name: "Play animation" })
		.click();
	await expect
		.poll(() => beam.evaluate((svg: SVGSVGElement) => svg.animationsPaused()))
		.toBe(false);
	await page.emulateMedia({ reducedMotion: "reduce" });
	await expect(
		page.locator("#metrics button, #systems button, #systems animate")
	).toHaveCount(0);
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
