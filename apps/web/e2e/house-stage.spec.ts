import { expect, test } from "@playwright/test";

for (const [path, first, second] of [
	[
		"/case-studies/maerkische-projekt-bau",
		"Kante zwischen Plan und Rohbau verschieben",
		"Kante zwischen Rohbau und fertigem Haus verschieben",
	],
	[
		"/en/case-studies/maerkische-projekt-bau",
		"Move the edge between plan and shell",
		"Move the edge between shell and finished house",
	],
] as const) {
	test(`The house shows its three views by pointer and keyboard on ${path}`, async ({
		page,
	}) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto(path);
		const handles = page.locator("#house [data-edge]");
		await handles.first().scrollIntoViewIfNeeded();
		await page
			.locator("#house")
			.evaluate((node) =>
				node.scrollIntoView({ behavior: "instant", block: "end" })
			);
		const left = async (index: number) =>
			(await handles.nth(index).boundingBox())?.x ?? Number.NaN;
		await expect
			.poll(async () => (await left(1)) - (await left(0)))
			.toBeGreaterThan(80);

		// Each handle moves its own edge and takes the other one along
		const box = await handles.first().boundingBox();
		if (!box) {
			throw new Error("The first handle has no box");
		}
		const y = box.y + box.height / 2;
		const frame = await handles.first().locator("xpath=../..").boundingBox();
		if (!frame) {
			throw new Error("The house has no box");
		}
		const right = frame.x + frame.width;
		await page.mouse.move(box.x + box.width / 2, y);
		await page.mouse.down();
		await page.mouse.move(right - 1, y, { steps: 4 });
		await page.mouse.up();
		// A handle is a little smaller while it is held
		expect(Math.abs((await left(1)) - (await left(0)))).toBeLessThan(3);
		await handles.nth(1).hover();
		await page.mouse.down();
		await page.mouse.move(frame.x + 1, y, { steps: 4 });
		await page.mouse.up();
		expect(await left(1)).toBeLessThan(frame.x + 60);
		expect(await left(0)).toBeLessThan(frame.x + 60);

		const edge = page.getByRole("slider", { name: second });
		await edge.focus();
		await edge.press("End");
		await expect.poll(() => left(1)).toBeGreaterThan(right - 80);
		expect(await left(0)).toBeLessThan(frame.x + 60);
		await expect(page.getByRole("slider", { name: first })).toBeAttached();
	});
}
