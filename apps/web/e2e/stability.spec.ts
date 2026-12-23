import { expect, test } from "@playwright/test";

test("the homepage hero keeps its height before its pictures arrive", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	const height = async (width: number) => {
		await page.setViewportSize({ width, height: 844 });
		await page.goto("/");
		return page.locator("#hero").evaluate((hero) => hero.clientHeight);
	};
	const full = [await height(390), await height(1440)];
	await page.route("**/_next/image**", (route) => route.abort());
	expect([await height(390), await height(1440)]).toEqual(full);
});

test("the homepage wall moves without controls and stands still on request", async ({
	page,
}) => {
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		for (const reducedMotion of ["no-preference", "reduce"] as const) {
			await page.emulateMedia({ reducedMotion });
			await page.goto("/");
			const wall = page.locator("#hero .hw");
			await expect(wall.locator(".hw-tile:visible")).toHaveCount(54);
			await expect(
				page.locator("#hero").locator("video[controls], button:visible")
			).toHaveCount(0);
			// The best work stands in the middle, with and without motion
			for (const name of [
				"pages%2Fmpb-de",
				"clips%2Fautomate-de",
				"clips%2Fscreencurve-de",
			]) {
				expect(
					await wall.evaluate((node, part) => {
						const box = node.getBoundingClientRect();
						return [...node.querySelectorAll(`img[src*="${part}"]`)].some(
							(img) => {
								const frame = img.closest(".hw-tile")?.getBoundingClientRect();
								return (
									frame &&
									frame.bottom > box.top + 40 &&
									frame.top < box.bottom - 40 &&
									frame.right > box.left + 40 &&
									frame.left < box.right - 40
								);
							}
						);
					}, name)
				).toBe(true);
			}
			const moving = await wall.evaluate(
				(node) =>
					node
						.getAnimations({ subtree: true })
						.filter((a) => (a as CSSAnimation).animationName?.startsWith("hw-"))
						.length
			);
			// Five columns, and the 8 long pages in each of the two sets
			expect(moving).toBe(reducedMotion === "reduce" ? 0 : 21);
			const playing = () =>
				wall
					.locator("video")
					.evaluateAll(
						(clips) =>
							clips.filter((clip) => !(clip as HTMLVideoElement).paused).length
					);
			const scenes = wall.locator(".ss-stage");
			if (reducedMotion === "reduce") {
				expect(await playing()).toBe(0);
				await expect(scenes).toHaveCount(0);
			} else {
				await expect.poll(playing).toBeGreaterThan(0);
				// Phones show the stills of the live scenes
				await (width < 768
					? expect(scenes).toHaveCount(0)
					: expect(scenes).not.toHaveCount(0));
			}
		}
	}
});

test("the house in the selected work is a slider and still a link", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto("/");
	const house = page.locator(".mh").first();
	await house.scrollIntoViewIfNeeded();
	const knob = house.locator(".mh-knob").last();
	await expect(knob).toHaveCSS("opacity", "1");
	const edge = () =>
		house.evaluate((node) =>
			Number(getComputedStyle(node).getPropertyValue("--mh-built"))
		);
	await expect.poll(edge).toBe(66.67);
	const box = await knob.boundingBox();
	if (!box) {
		throw new Error("Missing handle");
	}
	await page.mouse.move(box.x + 20, box.y + 20);
	await page.mouse.down();
	await page.mouse.move(box.x + 180, box.y + 20, { steps: 5 });
	await page.mouse.up();
	expect(await edge()).toBeGreaterThan(75);
	// The tour of the views ends once a visitor has taken a handle
	await expect(house).toHaveCSS("animation-name", "none");
	await expect(page).toHaveURL("/");
	await house.click({ position: { x: 20, y: 40 } });
	await expect(page).toHaveURL("/case-studies/maerkische-projekt-bau");
});

test("every project preview plays in view, on phones too", async ({ page }) => {
	for (const [width, reducedMotion] of [
		[390, "no-preference"],
		[1440, "no-preference"],
		[390, "reduce"],
	] as const) {
		await page.emulateMedia({ reducedMotion });
		await page.setViewportSize({ width, height: 844 });
		await page.goto("/case-studies");
		const previews = page.locator(".surface-card .media-frame");
		await expect(previews).toHaveCount(13);
		for (const preview of await previews.all()) {
			await preview.scrollIntoViewIfNeeded();
			const held = preview.locator(
				"xpath=descendant-or-self::*[@data-scene-paused]"
			);
			await (reducedMotion === "reduce"
				? expect(held).not.toHaveCount(0)
				: expect(held).toHaveCount(0));
		}
	}
});

test("the screencurve preview loads in view, holds on request and rests without motion", async ({
	page,
}) => {
	const loaded: string[] = [];
	page.on("request", (request) => {
		if (request.url().endsWith("screencurve-de.mp4")) {
			loaded.push(request.url());
		}
	});
	const clip = page.locator('video[src$="screencurve-de.mp4"]').first();
	const paused = () =>
		clip.evaluate((video) => (video as HTMLVideoElement).paused);
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/industries");
	await clip.scrollIntoViewIfNeeded();
	expect(await paused()).toBe(true);
	expect(loaded).toEqual([]);
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await expect.poll(paused).toBe(false);
	expect(loaded.length).toBeGreaterThan(0);
	const player = page
		.locator(".group\\/player")
		.filter({ has: page.locator('video[src$="screencurve-de.mp4"]') })
		.first();
	await player.hover();
	await player.getByRole("button", { name: "Animation anhalten" }).click();
	await expect.poll(paused).toBe(true);
	await player.getByRole("button", { name: "Animation abspielen" }).click();
	await expect.poll(paused).toBe(false);
	await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
	await expect.poll(paused).toBe(true);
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
