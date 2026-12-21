import { expect, type Locator, test } from "@playwright/test";

// Resolve the same theme tokens as the main site, including dark mode.
// Detect a local text utility overriding the correct action variant.
async function expectPalette(control: Locator) {
	const colors = await control.evaluate((element) => {
		const token = "primary";
		const sample = document.createElement("span");
		sample.style.color = `var(--${token}-foreground)`;
		sample.style.backgroundColor = `var(--${token})`;
		element.appendChild(sample);
		const style = getComputedStyle(element);
		const reference = getComputedStyle(sample);
		const result = {
			actual: [style.backgroundColor, style.color],
			expected: [reference.backgroundColor, reference.color],
		};
		sample.remove();
		return result;
	});
	expect(colors.actual).toEqual(colors.expected);
}

const offerTerms = /kostenfrei/i;
const discountCopy =
	/kostenlos|kostenfrei|unverbindlich|\bfree\b|no obligation/i;
const callCount = /zwei gespräche|beide gespräche|two calls|both calls/i;
const excludedCampaignProject =
	/von[ -]?platen|finanzierungszertifikat|ohyp|rautenberg|old[ -]?world[ -]?labs|\/owl[./-]|\/relay\/|\/keel\/|\/morrow\//i;
const offers = ["launch", "operate", "automate"] as const;
test.beforeEach(async ({ page }) => {
	await page.addInitScript(() =>
		localStorage.setItem(
			"webvise-consent-v1",
			JSON.stringify({ choice: "denied" })
		)
	);
	await page.route("**/api/trpc/**", (route) => route.abort());
});

const retiredUI =
	/Standbilder|film stills|Atlas|Anwendungsbeispiele|Belegabgleich ausprobieren|5\.000 €|€5,000|Was soll Ihre Website leisten/i;
const conceptBadge = /Konzept|Concept/i;
const exampleLabel = /Beispiel|Example/i;
const constructionCopy = /Bauplan|Baupläne|Grundriss/i;
const ads = {
	launch: {
		content: "lokale_suche",
		de: "Webdesign für",
		en: "Web design for",
		scene: { de: "Bauunternehmen bei Berlin", en: "Home builders near Berlin" },
	},
	operate: {
		content: "custom_software",
		de: "Alle Aufträge",
		en: "All your orders",
		scene: { de: "Auftrag 418", en: "Order 418" },
	},
	automate: {
		content: "terminbestaetigung",
		de: "Projekttermine",
		en: "dates in sync.",
		scene: { de: "21. Mai · Projektstart", en: "21 May · Project launch" },
	},
} as const;

for (const lang of ["de", "en"] as const) {
	const de = lang === "de";
	const prefix = de ? "" : "/en";
	for (const offer of offers) {
		const path = `${prefix}/lp/${offer}`;
		const ad = ads[offer];
		const query = `?utm_source=instagram&utm_medium=paid_social&utm_campaign=${offer}&utm_content=${ad.content}`;
		test(`${lang} ${offer} has one email field, one action and static project images`, async ({
			page,
		}) => {
			await page.setViewportSize({ width: 390, height: 844 });
			await page.goto(path);
			await expect(page.locator("html")).toHaveAttribute("lang", lang);
			await expect(page.locator("meta[name=robots]")).toHaveAttribute(
				"content",
				"noindex, nofollow"
			);
			expect(
				await page.locator("meta[property='og:image']").getAttribute("content")
			).toContain(`/images/campaign/${offer}-${lang}.jpg`);
			for (const url of [path, path + query]) {
				await page.goto(url);
				const main = page.locator("main");
				expect(await main.innerHTML()).not.toMatch(excludedCampaignProject);
				await expect(main).not.toContainText(retiredUI);
				await expect(main).not.toContainText(callCount);
				await expect(
					main.locator(
						"button:not(footer button, #request button, header button)"
					)
				).toHaveCount(1);
				await expect(
					main.locator("input:visible, textarea, select")
				).toHaveCount(1);
				await expect(main.locator("input[type=email]")).toBeVisible();
				await expect(main.locator("#concept h1")).not.toContainText(
					discountCopy
				);
				await expect(main.locator("#request-note")).toContainText(
					de ? offerTerms : "free"
				);
				await expect(main.locator("#request-email")).toHaveAttribute(
					"aria-describedby",
					"request-note"
				);
				const action = {
					launch: de ? "Website besprechen" : "Discuss my website",
					operate: de ? "Software besprechen" : "Discuss my workflow",
					automate: de ? "PDF-Import besprechen" : "Discuss PDF imports",
				}[offer];
				const label =
					offer === "automate" && url !== path
						? { de: "Kalender besprechen", en: "Discuss my calendar" }[lang]
						: action;
				await expect(main.locator("form button")).toHaveText(label);
				await expect(main.locator("#request button")).toHaveText(label);
				await expect(main.locator("form")).toContainText(
					de ? "Terminvorschlag per E‑Mail" : "email you a time"
				);
				const visual = main.locator("#concept figure");
				await expect(visual).not.toContainText(conceptBadge);
				if (url === path) {
					await expect(visual.locator(":scope > div")).toHaveCount(3);
					if (offer !== "operate") {
						await expect(visual).not.toContainText(ad.scene[lang]);
					}
					if (offer === "operate") {
						await expect(visual).toContainText(
							de ? "Auftrag 418" : "Order 418"
						);
						await expect(visual.locator('img[src*="booking"]')).toHaveCount(0);
					}
					if (offer === "automate") {
						await expect(visual).toContainText(
							de ? "Bestellung 418" : "Order 418"
						);
						await expect(visual).toContainText(de ? "120 Stück" : "120 units");
					}
				} else {
					await expect(visual).toContainText(ad.scene[lang]);
					const story = {
						launch: de ? "Projektanfrage" : "Project enquiry",
						operate: de ? "Packliste" : "Packing list",
						automate: de ? "Freigegeben." : "Approved.",
					};
					await expect(visual).toContainText(story[offer]);
					await expect(main.locator("#concept h1")).toContainText(ad[lang]);
				}
				await expect(main.locator("#examples")).toBeVisible();
				const chart = main.locator("#outcome figure");
				await expect(chart).toHaveAttribute("data-service", offer);
				await expect(chart.locator("figcaption")).not.toContainText(
					exampleLabel
				);
				await expect(
					main.locator(
						"#outcome button, #outcome input, #outcome a, #outcome [tabindex]"
					)
				).toHaveCount(0);
				await expect(
					main
						.locator("#concept figure, #examples")
						.locator("button, a, input, details, [tabindex], [role=button]")
				).toHaveCount(0);
				await expect(
					main.locator(
						"#concept h2,#concept figcaption, #preview-title, a[href*='film-credits']"
					)
				).toHaveCount(0);
				const totals = main.locator(
					offer === "automate" && url === path ? "#examples dd" : "#outcome dd"
				);
				if (offer === "automate" && url === path) {
					await expect(totals).toHaveText(
						de ? ["ca. 5 Std.", "< 5 Min."] : ["~5 hours", "< 5 min"]
					);
					await expect(main.locator("#examples")).toContainText(
						de ? "Architekt" : "architect"
					);
					await expect(chart.locator("mark")).toHaveText(
						de ? ["21. Mai", "22. Mai"] : ["21 May", "22 May"]
					);
					await expect(chart).toContainText(de ? "Freigabe" : "approval");
					await expect(visual).toContainText(de ? "Prüfen" : "Review");
					await expect(main.locator("#request-note")).toContainText(
						de ? "Beschreibung genügt" : "No documents needed"
					);
				} else if (offer === "launch") {
					await expect(chart).toContainText("Wildau");
					await expect(chart).toContainText("August 2026");
					await expect(chart.locator("img")).toHaveAttribute(
						"src",
						new RegExp(`mpb-office-${lang}`)
					);
					if (url !== path) {
						await expect(main.locator("#examples img")).toHaveAttribute(
							"src",
							new RegExp(`wildau-${lang}`)
						);
						await expect(main.locator("#examples")).not.toContainText("hyyve");
					}
					await expect(chart).not.toContainText("3%");
				} else {
					const target = de ? "21. Mai" : "21 May";
					await expect(totals).toHaveText([target, target]);
					await expect(chart.locator("del")).toHaveText(
						de ? "14. Mai" : "14 May"
					);
				}
				const founder = main.locator("#founder");
				await expect(
					founder.getByRole("img", { name: "Sebastian Kehle" })
				).toBeVisible();
				await expect(
					founder.getByRole("img", { name: "OpenAI Select Partner" })
				).toBeVisible();
				await expect(founder).toContainText(
					de ? "Design & Entwicklung" : "Design & Engineering"
				);
				await expect(founder.locator("button,a")).toHaveCount(0);
				await expect(main.locator("#terms p").first()).toContainText(
					de ? "Im Erstgespräch" : "On our first call"
				);
				await expect(main.locator("#process li")).toHaveCount(3);
				await expect(main.locator("#terms")).toContainText(
					de ? offerTerms : "free"
				);
				await expect(main.locator("#request-note span")).toHaveText(
					await main.locator("#request p").innerText()
				);
				await expect(main.locator("#process h3").last()).toHaveText(
					{
						launch: de ? "Ein Angebot anfragen" : "Ask for a quote",
						operate: de ? "Einführung im Team" : "Roll out with your team",
						automate:
							url === path
								? { de: "Import mit Ausnahmen testen", en: "Test exceptions" }[
										lang
									]
								: { de: "Freigabe testen", en: "Test approvals" }[lang],
					}[offer]
				);
				if (offer === "operate") {
					await expect(main.locator("#concept")).not.toContainText(
						constructionCopy
					);
					await expect(
						visual.locator('img[src*="/route."],img[src*="orders-"]')
					).toHaveCount(0);
					await expect(visual.locator("strong")).toHaveText(
						de ? ["21. Mai", "21. Mai"] : ["21 May", "21 May"]
					);
					await expect(visual).toContainText(de ? "Packliste" : "Packing list");
					await expect(main.locator("#examples")).toContainText("screencurve");
					await expect(main.locator("#examples")).toContainText(
						"Märkische Projekt Bau"
					);
				}
				if (offer === "automate") {
					if (url === path) {
						await expect(main.locator("#examples img")).toHaveCount(1);
						await expect(main.locator("#examples")).toContainText("GAEB");
						await expect(main).not.toContainText("Slack");
					} else {
						await expect(main.locator("#examples")).toContainText("Vellkeep");
						await expect(main.locator("#examples")).toContainText("Slack");
						await expect(main.locator("#outcome")).not.toContainText("PDF");
					}
					await expect(main.locator("#concept figure")).toContainText(
						de ? "21. Mai" : "21 May"
					);
				}
			}

			const send = page.locator("main form button");
			await expectPalette(send);
			await expectPalette(page.locator("#request button"));
			await page.locator("#request button").click();
			await expect(page.locator("#request-email")).toBeFocused();
			await expect(page).toHaveURL(`${path}${query}`);
		});

		test(`${lang} ${offer} sends only email and source with no extra step`, async ({
			page,
		}) => {
			const calls: unknown[] = [];
			await page.route("**/api/trpc/contact.submit**", (route) => {
				calls.push(route.request().postDataJSON()["0"]);
				return route.fulfill({
					json: [{ result: { data: { success: true, accepted: true } } }],
				});
			});
			await page.goto(path + query);
			const email = page.locator("#request-email");
			await email.fill("test@example.com");
			expect(calls).toHaveLength(0);
			await email.press("Enter");
			await expect(page.locator("#request-sent")).toBeFocused();
			await expect(page.locator("#request")).toBeHidden();
			expect(calls).toEqual([
				{
					email: "test@example.com",
					website: "",
					elapsedMs: expect.any(Number),
					campaign: {
						offer,
						locale: lang,
						inline: true,
						utmSource: "instagram",
						utmMedium: "paid_social",
						utmCampaign: offer,
						utmContent: ad.content,
					},
				},
			]);
			expect(
				(calls[0] as { elapsedMs: number }).elapsedMs
			).toBeGreaterThanOrEqual(2000);
			expect(
				await page.evaluate(() =>
					JSON.stringify([
						history.state,
						localStorage,
						sessionStorage,
						location.href,
					])
				)
			).not.toContain("test@example.com");
		});
	}
}

test("the header leads back to the same email field only between calls to action", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 720 });
	await page.goto("/lp/operate?utm_content=custom_software");
	const shortcut = page.locator("header button");
	await expect(shortcut).toHaveCount(0);
	const email = page.locator("#request-email");
	await email.fill("test@example.com");
	await page
		.locator("#outcome")
		.evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
	await expect(shortcut).toBeInViewport({ ratio: 1 });
	await shortcut.click();
	await expect(email).toBeFocused();
	await expect(email).toHaveValue("test@example.com");
	await expect(shortcut).toHaveCount(0);
	await page.locator("#request").scrollIntoViewIfNeeded();
	await expect(page.locator("#request button")).toBeInViewport();
	await expect(shortcut).toHaveCount(0);
});

test("single-field requests preserve the typed email across language changes", async ({
	page,
}) => {
	const query =
		"?utm_source=ig&utm_campaign=M%C3%BCnchen+%26+Berlin&utm_content=Bild+2";
	for (const suffix of ["", "/request"]) {
		const path = `/lp/launch${suffix}`;
		await page.goto(path + query);
		const email = page.locator("#request-email");
		await expect(email).toHaveValue("");
		await email.fill("person@example.org");
		await page.locator("header a[lang=en]").click();
		await expect(page).toHaveURL(`/en${path}${query}`);
		await expect(email).toHaveValue("person@example.org");
		await page.locator("header a[lang=de]").click();
		await expect(page).toHaveURL(path + query);
		await expect(email).toHaveValue("person@example.org");
		await expect(page.locator("main form input:visible")).toHaveCount(1);
	}
});

test("only consented, accepted enquiries count and retry preserves email", async ({
	page,
}) => {
	const events: unknown[] = [];
	await page.exposeFunction("recordEvent", (...args: unknown[]) =>
		events.push(args)
	);
	await page.addInitScript(() => {
		const browser = window as unknown as Record<string, unknown>;
		browser.gtag = browser.recordEvent;
	});
	await page.goto("/lp/operate");
	const email = page.locator("#request-email");
	await email.fill("test@example.com");
	expect(events).toEqual([]);
	await page.goto("/en/lp/automate/request");
	await page.evaluate(() =>
		localStorage.setItem(
			"webvise-consent-v1",
			JSON.stringify({ choice: "granted" })
		)
	);
	const calls: unknown[] = [];
	await page.route("**/api/trpc/contact.submit**", (route) => {
		calls.push(route.request().postDataJSON()["0"]);
		return route.fulfill({
			json: [
				{
					result: {
						data:
							calls.length === 1
								? { success: true }
								: { success: true, accepted: true },
					},
				},
			],
		});
	});
	const send = page.locator("main form button");
	await email.fill("bad");
	await send.click();
	await expect(email).toBeFocused();
	await expect(page.locator("main form [role=alert]")).toBeVisible();
	expect(calls).toHaveLength(0);
	await email.fill("person@example.org");
	await send.click();
	await expect(page.locator("main form [role=alert]")).toBeVisible();
	await expect(email).toHaveValue("person@example.org");
	const properties = { offer: "automate", locale: "en" };
	expect(events).toEqual([["event", "campaign_request_started", properties]]);
	await send.click();
	await expect(page.locator("#request-sent")).toBeFocused();
	expect(calls).toHaveLength(2);
	expect(calls[0]).toMatchObject({
		campaign: { ...properties, inline: false },
	});
	await expect
		.poll(() => events)
		.toEqual([
			["event", "campaign_request_started", properties],
			["event", "campaign_request_submitted", properties],
		]);
});

test("a language switch during delivery keeps the same request and confirmation", async ({
	page,
}) => {
	const gate = Promise.withResolvers<void>();
	let submissions = 0;
	await page.route("**/api/trpc/contact.submit**", async (route) => {
		submissions++;
		await gate.promise;
		await route.fulfill({
			json: [{ result: { data: { success: true, accepted: true } } }],
		});
	});
	await page.goto("/lp/operate?utm_content=custom_software");
	await page.locator("#request-email").fill("person@example.org");
	const button = page.locator("main form button");
	const sent = page.waitForRequest("**/api/trpc/contact.submit**");
	await button.click();
	await sent;
	try {
		await page.locator("header a[lang=en]").click();
		await expect(page.locator("html")).toHaveAttribute("lang", "en");
		await expect(button).toBeDisabled();
		await expect(page.locator("#request-email")).toHaveValue(
			"person@example.org"
		);
	} finally {
		gate.resolve();
	}
	await expect(page.locator("#request-sent")).toBeFocused();
	await page.locator("header a[lang=de]").click();
	await expect(page.locator("html")).toHaveAttribute("lang", "de");
	await expect(page.locator("#request-sent")).toBeVisible();
	expect(submissions).toBe(1);
});

test("an analytics error cannot undo a successful request", async ({
	page,
}) => {
	let count = 0;
	await page.route("**/api/trpc/contact.submit**", (route) => {
		count++;
		return route.fulfill({
			json: [{ result: { data: { success: true, accepted: true } } }],
		});
	});
	await page.goto("/lp/operate");
	await page.evaluate(() => {
		localStorage.setItem(
			"webvise-consent-v1",
			JSON.stringify({ choice: "granted" })
		);
		Object.assign(window, {
			gtag: () => {
				throw new Error("Analytics unavailable");
			},
		});
	});
	await page.locator("#request-email").fill("test@example.org");
	await page.locator("main form button").click();
	await expect(page.locator("#request-sent")).toBeFocused();
	expect(count).toBe(1);
});

test("email and send button remain visible when the keyboard shrinks the viewport", async ({
	page,
}) => {
	const fresh = await page.context().newPage();
	await fresh.route("**/api/trpc/**", (route) => route.abort());
	await fresh.setViewportSize({ width: 375, height: 720 });
	await fresh.goto("/lp/operate?utm_content=custom_software");
	const banner = fresh.getByRole("dialog");
	await expect(banner).toBeVisible();
	await fresh
		.locator("#outcome")
		.evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
	await fresh.locator("header button").click();
	await fresh.setViewportSize({ width: 375, height: 400 });
	const email = fresh.locator("#request-email");
	await expect(email).toBeFocused();
	await expect
		.poll(async () => {
			const field = await email.boundingBox();
			const button = await fresh.locator("main form button").boundingBox();
			const header = await fresh.locator("header").boundingBox();
			const notice = await banner.boundingBox();
			return !!(
				field &&
				button &&
				header &&
				notice &&
				field.y >= header.y + header.height &&
				button.y + button.height <= Math.min(400, notice.y)
			);
		})
		.toBe(true);
	await fresh.close();
});

test("the entire visual story is visible above the consent notice on a first phone visit", async ({
	page,
}) => {
	const fresh = await page.context().newPage();
	await fresh.route("**/api/trpc/**", (route) => route.abort());
	await fresh.emulateMedia({ reducedMotion: "reduce" });
	for (const lang of ["", "/en"]) {
		for (const offer of offers) {
			await fresh.goto(
				`${lang}/lp/${offer}?utm_source=instagram&utm_content=${ads[offer].content}`
			);
			const notice = fresh.getByRole("dialog");
			await expect(notice).toBeVisible();
			await fresh.evaluate(async () => document.fonts.ready);
			for (const [width, height] of [
				[375, 812],
				[390, 844],
				[430, 932],
			]) {
				await fresh.setViewportSize({ width, height });
				const bottom = await fresh
					.locator("#concept figure > div")
					.evaluateAll((nodes) =>
						Math.max(
							...nodes.map((node) => node.getBoundingClientRect().bottom)
						)
					);
				const banner = await notice.boundingBox();
				expect(bottom, `${lang}/${offer} at ${width}`).toBeLessThanOrEqual(
					banner?.y ?? 0
				);
			}
		}
	}
	await fresh.close();
});

for (const lang of ["de", "en"] as const) {
	const de = lang === "de";
	const prefix = de ? "" : "/en";
	const variants = [
		{
			offer: "launch",
			content: "lokale_suche",
			copy: de ? "lokale Suche" : "local search",
			item: de ? "Seitenentwurf" : "page design",
		},
		{
			offer: "operate",
			content: de ? "auftrag_418" : "order_418",
			copy: de ? "individuelle Auftragssoftware" : "custom order software",
			item: de ? "Entwurf" : "screen design",
		},
		{
			offer: "automate",
			content: "pdf_import",
			copy: de ? "Bestellnummer" : "order numbers",
			item: de ? "Ablaufplan" : "automation plan",
		},
	];
	for (const { offer, content, copy, item } of variants) {
		test(`${lang} ${offer} Instagram link keeps the offer and visual clear of consent`, async ({
			page,
		}) => {
			const fresh = await page.context().newPage();
			await fresh.route("**/api/trpc/**", (route) => route.abort());
			await fresh.goto(
				`${prefix}/lp/${offer}?utm_source=instagram&utm_medium=paid_social&utm_campaign=${offer}_${lang}_reel&utm_content=${content}`
			);
			const banner = fresh.getByRole("dialog");
			await expect(banner).toBeVisible();
			await expect(fresh.locator("#concept p").first()).toContainText(copy);
			await expect(fresh.locator("#request-note")).toContainText(item);
			await expect(fresh.locator("#request-note")).toContainText(
				de ? offerTerms : "free"
			);
			await fresh.evaluate(async () => document.fonts.ready);
			for (const [width, height] of [
				[390, 844],
				[375, 812],
				[360, 670],
				[320, 568],
			]) {
				await fresh.setViewportSize({ width, height });
				const layout = await fresh.locator("#concept").evaluate((el) => {
					const bounds = (selector: string) =>
						el.querySelector(selector)?.getBoundingClientRect();
					const form = bounds("#request-note");
					const consent = bounds('[role="dialog"]');
					const art = Array.from(el.querySelectorAll("figure > div"), (n) =>
						n.getBoundingClientRect()
					);
					if (!(form && consent)) {
						return false;
					}
					return (
						form.bottom <= consent.top &&
						form.bottom <= window.innerHeight &&
						art.every(
							(r) => r.bottom <= consent.top || r.top >= consent.bottom
						) &&
						document.documentElement.scrollWidth === window.innerWidth
					);
				});
				expect(layout, `${lang}/${offer} at ${width} × ${height}`).toBe(true);
			}
			const cta = fresh.locator("#request button");
			await fresh
				.locator("#terms")
				.evaluate((e) =>
					e.scrollIntoView({ block: "start", behavior: "instant" })
				);
			await expect(cta).toBeInViewport({ ratio: 1 });
			const size = await cta.boundingBox();
			expect(size?.width).toBeGreaterThanOrEqual(210);
			expect(size?.height).toBeGreaterThanOrEqual(52);
			await cta.click();
			await expect(fresh.locator("#request-email")).toBeFocused();
			await fresh.close();
		});
	}
}

test("a first-time visitor can submit above the cookie notice", async ({
	page,
}) => {
	const fresh = await page.context().newPage();
	await fresh.route("**/api/trpc/**", (route) => route.abort());
	for (const path of ["/lp/launch", "/en/lp/operate", "/lp/automate"]) {
		await fresh.setViewportSize({ width: 320, height: 568 });
		await fresh.goto(path);
		const banner = fresh.getByRole("dialog");
		await expect(banner).toBeVisible();
		const cta = fresh.locator("main form button");
		await expect(cta).toBeInViewport({ ratio: 1 });
		await expect
			.poll(async () => {
				const a = await cta.boundingBox(),
					b = await banner.boundingBox();
				return !!(a && b && a.y + a.height <= b.y);
			})
			.toBe(true);
		await cta.click({ trial: true });
	}
	await fresh.close();
});

test("hero and form fit narrow screens at double zoom", async ({ page }) => {
	await page.setViewportSize({ width: 640, height: 960 });
	for (const offer of offers) {
		await page.goto(`/lp/${offer}`);
		await page.evaluate(async () => {
			document.documentElement.style.zoom = "2";
			await document.fonts.ready;
		});
		const clipped = await page
			.locator(
				"main h1, form input:visible, form button, #request button, #examples figcaption"
			)
			.evaluateAll((items) =>
				items
					.filter((item) => item.scrollWidth > item.clientWidth + 1)
					.map((item) => item.textContent)
			);
		expect(clipped).toEqual([]);
		expect(
			await page
				.locator("#request-email")
				.evaluate((input) => input.clientWidth)
		).toBeGreaterThan(180);
	}
});

test.describe("when scripts are unavailable", () => {
	test.use({ javaScriptEnabled: false });
	test("offers email instead of posting the form to the page", async ({
		page,
	}) => {
		await page.goto("/lp/operate/request");
		await expect(page.locator("main form button[type=submit]")).toBeDisabled();
		await expect(
			page.locator("main").getByRole("link", { name: "mail@webvise.io" })
		).toHaveAttribute("href", "mailto:mail@webvise.io");
	});
});

test("unrecognised offers return 404", async ({ request }) => {
	const result = await request.get("/lp/no-such-offer");
	expect(result.status()).toBe(404);
});

test("launch presents three distinct websites and connects the dated result to its client", async ({
	page,
}) => {
	await page.goto("/lp/launch");
	for (const name of ["screencurve", "Kernspan", "Märkische Projekt Bau"]) {
		await expect(
			page.locator("#concept").getByRole("img", { name, exact: true })
		).toBeVisible();
	}
	await expect(page.locator("#concept figure img")).toHaveCount(3);
	await expect(page.locator("#concept figure button")).toHaveCount(0);
	await expect(page.locator("#evidence")).toContainText("7. Dezember 2026");
	await expect(page.locator("#evidence")).toContainText(
		"best construction company wildau"
	);
	const result = page
		.locator("#concept")
		.getByRole("img", { name: "Märkische Projekt Bau", exact: true });
	await result.scrollIntoViewIfNeeded();
	expect(await result.getAttribute("src")).toContain("site-hero");
	await expect
		.poll(() =>
			result.evaluate((el: HTMLImageElement) =>
				Math.abs(
					el.clientWidth / el.clientHeight - el.naturalWidth / el.naturalHeight
				)
			)
		)
		.toBeLessThan(0.02);

	await expect(page.locator("#examples")).toContainText("hyyve");
	const screens = page.locator("#examples img");
	await expect(screens).toHaveCount(2);
	for (const image of await screens.all()) {
		await image.scrollIntoViewIfNeeded();
		await expect
			.poll(() =>
				image.evaluate((item: HTMLImageElement) =>
					Math.abs(
						item.clientWidth / item.clientHeight -
							item.naturalWidth / item.naturalHeight
					)
				)
			)
			.toBeLessThan(0.02);
	}
});

for (const lang of ["de", "en"]) {
	test(`the ${lang} site keeps campaigns in the shared footer and service links in navigation`, async ({
		baseURL,
		page,
	}) => {
		const prefix = lang === "en" ? "/en" : "";
		const home = prefix || "/";
		await page.goto(home);
		const footerLinks = await page
			.locator("footer a")
			.evaluateAll((links) => links.map((a) => a.getAttribute("href")));
		for (const path of [home, `${prefix}/services`]) {
			await page.goto(path);
			await expect(
				page.locator('header a[href*="/lp/"], main a[href*="/lp/"]')
			).toHaveCount(0);
			await expect(page.locator('footer a[href*="/lp/"]')).toHaveCount(3);
			for (const offer of offers) {
				await expect(
					page.locator(`footer a[href="${prefix}/lp/${offer}"]`)
				).toBeVisible();
				if (path === home) {
					await expect(
						page.locator(
							`#services-${offer} a[href="${prefix}/services#${offer}"]`
						)
					).toBeVisible();
				} else {
					await expect(
						page.locator(`main #${offer} a[href*="/services/"]`)
					).toHaveCount(5);
				}
			}
		}
		for (const offer of offers) {
			for (const suffix of ["", "/request"]) {
				await page.context().addCookies([
					{
						name: "NEXT_LOCALE",
						value: lang === "de" ? "en" : "de",
						url: baseURL ?? "",
					},
				]);
				await page.goto(`${prefix}/lp/${offer}${suffix}`);
				await expect(page.locator("footer")).toHaveCount(1);
				expect(
					await page
						.locator("footer a")
						.evaluateAll((links) => links.map((a) => a.getAttribute("href")))
				).toEqual(footerLinks);
				const logo = page.locator("header a:has(svg)");
				await expect(logo).toHaveAttribute("href", home);
				await expect(logo).toHaveAccessibleName(
					lang === "de" ? "webvise Startseite" : "webvise home"
				);
			}
		}
		await page.locator("header a:has(svg)").click();
		await expect(page).toHaveURL(home);
		await expect(page.locator("html")).toHaveAttribute("lang", lang);
		await page.goto(lang === "de" ? "/impressum" : "/en/imprint");
		await expect(page.locator("#film-credits")).toContainText("Martin Sandin");
	});
}

for (const lang of ["de", "en"]) {
	test(`the ${lang} mobile menu opens the matching services section`, async ({
		page,
	}) => {
		const prefix = lang === "en" ? "/en" : "";
		await page.setViewportSize({ width: 390, height: 844 });
		for (const offer of offers) {
			await page.goto(`${prefix}/about`);
			await page
				.getByRole("button", {
					name: lang === "en" ? "Open menu" : "Menü öffnen",
				})
				.click();
			const href = `${prefix}/services#${offer}`;
			await page.locator(`header a[href="${href}"]:visible`).click();
			await expect(page).toHaveURL(href);
			await expect(page.locator(`main #${offer} h2`)).toBeInViewport();
		}
	});
}
