import { expect, type Page, test } from "@playwright/test";

// Intercept only late downloads. Don't depend on hashed production filenames.
const chunks = "**/_next/static/chunks/*.js";

async function openPage(page: Page, path: string) {
	await page.goto(path);
	const consent = page.locator('[role="dialog"][aria-live]');
	await consent.getByRole("button").first().click();
	await expect(consent).toHaveCount(0);
}

test("two selections during a slow download open only the latest image", async ({
	page,
}) => {
	await openPage(page, "/case-studies/vellkeep");
	const images = page.locator("main button.cursor-zoom-in");
	await images.first().scrollIntoViewIfNeeded();
	const { promise, resolve } = Promise.withResolvers<void>();
	await page.route(chunks, async (route) => {
		await promise;
		await route.continue();
	});
	try {
		await images.first().click();
		await expect(images.first()).toHaveAttribute("aria-busy", "true");
		await images.nth(1).click();
	} finally {
		resolve();
	}
	const viewer = page.getByRole("dialog");
	await expect(viewer.locator("img")).toHaveAttribute(
		"src",
		"/images/case-studies/vellkeep/decision.webp"
	);
	await page.keyboard.press("Escape");
	await expect(viewer).toHaveCount(0);
});

test("a missing animation cannot discard a successful report", async ({
	page,
}) => {
	await page.route("**/api/trpc/**", (route) =>
		route.fulfill({
			json: [
				{
					result: {
						data: {
							url: "https://example.org",
							mobile: { score: 78 },
							desktop: { score: 92 },
							projectedScore: 98,
							reportToken: "test",
						},
					},
				},
			],
		})
	);
	await openPage(page, "/wp-health-report");
	await page.route(chunks, (route) => route.abort());
	const report = page.locator("#wp-health-report");
	await report.locator('input[type="url"]').fill("example.org");
	await report.locator('button[type="submit"]').click();
	await expect(report.getByText("78", { exact: true })).toBeVisible();
	await expect(report.getByText("92", { exact: true })).toBeVisible();
	await expect(report.locator('input[type="email"]')).toBeVisible();
});

test("chat keeps the text if the Markdown renderer fails to load", async ({
	page,
}) => {
	await page.route("**/api/ai/chat", (route) =>
		route.fulfill({ status: 503, body: "Offline" })
	);
	await openPage(page, "/");
	await page.locator("[data-chat-launcher]").click();
	const chat = page.getByRole("dialog");
	const input = chat.locator("input");
	await expect(input).toBeVisible();
	await page.route(chunks, (route) => route.abort());
	await input.fill("Local test");
	await input.press("Enter");
	await expect(chat.getByRole("alert")).toBeVisible();
	await expect(chat.getByText("Local test", { exact: true })).toBeVisible();
	await input.fill("Another draft");
	await expect(input).toHaveValue("Another draft");
});

for (const [path, width, asset] of [
	["/case-studies", 1280, "screencurve-player-1-de.webp"],
	["/industries", 768, "admin-portal.webp"],
	["/industries", 768, "assembly-v2.webp"],
	["/industries", 1440, "screencurve-player-1-de.webp"],
	["/case-studies/keel", 1440, "hero-v2.webp"],
	["/decks/ai-consulting", 1440, "landing-v3.webp"],
] as const) {
	test(`${path} discovers ${asset} immediately at ${width}px`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto(path);
		// The same screen can also occur in the closed navigation menu.
		const image = page
			.locator(`main img[src*="${asset}"], footer img[src*="${asset}"]`)
			.first();
		await expect(image).toBeAttached();
		await expect(image).not.toHaveAttribute("loading", "lazy");
	});
}

for (const path of ["/unsubscribe", "/newsletter-confirmed"]) {
	test(`${path} keeps newsletter decisions separate from project enquiries`, async ({
		page,
	}) => {
		await page.goto(`${path}?success=true`);
		await expect(page.locator("main h1")).toHaveText(
			path === "/unsubscribe" ? "Sie sind abgemeldet" : "Sie sind angemeldet"
		);
		await expect(page.locator('main a[href="/book"]')).toHaveCount(0);
		await expect(page.locator('footer input[type="email"]')).toHaveCount(0);
		await expect(
			page.locator('footer img[src*="landing-v3.webp"]')
		).toHaveCount(0);
	});
}

test("a missing confirmation link never reports a successful signup", async ({
	page,
}) => {
	await page.goto("/newsletter-confirmed");
	await expect(page.locator("main h1")).toHaveText("Anmeldung nicht bestätigt");
});
