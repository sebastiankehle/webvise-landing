import { contactRouter } from "@webvise-app/api/routers/contact";
import { beforeEach, describe, expect, it, vi } from "vitest";

const envMock = vi.hoisted(() => ({
	ATTIO_API_KEY: "attio-test-key",
	BETTER_AUTH_SECRET: "test-secret-that-is-at-least-32-chars!!",
	CONTACT_EMAIL_TO: "mail@webvise.io",
	NODE_ENV: "test",
	RESEND_API_KEY: "test-key",
}));

vi.mock("@webvise-app/env/server", () => ({
	get env() {
		return envMock;
	},
}));

const insertValuesMock = vi.fn();

vi.mock("@webvise-app/db", () => ({
	db: {
		insert: () => ({
			values: (...args: unknown[]) => insertValuesMock(...args),
		}),
	},
}));

const VALID = {
	name: "Ada Lovelace",
	email: "Lead@Example.com",
	service: "web",
	message: "Hi",
};

describe("contactRouter.submit", () => {
	const fetchMock = vi.fn();
	let ipCounter = 0;

	function caller() {
		ipCounter += 1;
		return contactRouter.createCaller({
			ip: `contact-router-test-${ipCounter}`,
			session: null,
		});
	}

	beforeEach(() => {
		fetchMock.mockReset();
		insertValuesMock.mockReset();
		insertValuesMock.mockResolvedValue(undefined);
		fetchMock.mockImplementation((url: string) =>
			Promise.resolve(
				url.includes("attio.com/v2/objects")
					? new Response(
							JSON.stringify({ data: { id: { record_id: "rec_1" } } }),
							{ status: 200 }
						)
					: new Response("{}", { status: 200 })
			)
		);
		vi.stubGlobal("fetch", fetchMock);
		vi.spyOn(console, "error").mockImplementation(() => {
			// silence expected logs
		});
	});

	it("discards a honeypot submission without email or lead", async () => {
		await expect(
			caller().submit({ ...VALID, website: "https://spam.example" })
		).resolves.toEqual({ success: true });
		expect(fetchMock).not.toHaveBeenCalled();
		expect(insertValuesMock).not.toHaveBeenCalled();
	});

	it("discards a submission filled in too fast", async () => {
		await expect(
			caller().submit({ ...VALID, elapsedMs: 500 })
		).resolves.toEqual({ success: true });
		expect(fetchMock).not.toHaveBeenCalled();
		expect(insertValuesMock).not.toHaveBeenCalled();
	});

	it("sends one email and records one contact lead", async () => {
		await expect(caller().submit(VALID)).resolves.toEqual({ success: true });
		const urls = fetchMock.mock.calls.map((call) => call[0] as string);
		expect(
			urls.filter((u) => u === "https://api.resend.com/emails")
		).toHaveLength(1);
		expect(urls.some((u) => u.includes("attio.com/v2/notes"))).toBe(true);
		expect(insertValuesMock).toHaveBeenCalledOnce();
		expect(insertValuesMock.mock.calls[0]?.[0]).toMatchObject({
			email: "lead@example.com",
			eventType: "contact",
			placement: "contact_form",
			path: "/book",
			topic: "web",
		});
	});

	it("only accepts email alone for a valid campaign and never invents a name", async () => {
		await expect(caller().submit({ email: VALID.email })).rejects.toMatchObject(
			{ code: "BAD_REQUEST" }
		);
		expect(fetchMock).not.toHaveBeenCalled();
		await expect(
			caller().submit({
				email: VALID.email,
				campaign: {
					offer: "operate",
					locale: "de",
					inline: true,
					utmSource: "instagram",
					utmContent: "custom_software",
				},
				elapsedMs: 2000,
			})
		).resolves.toEqual({ success: true, accepted: true });
		const email = JSON.parse(fetchMock.mock.calls[0]?.[1].body);
		expect(email.subject).toContain(VALID.email);
		expect(email.text).toContain("utm_content: custom_software");
		expect(email.html).toContain(`mailto:${VALID.email}`);
		expect(JSON.stringify(email)).not.toContain("undefined");
		expect(insertValuesMock.mock.calls[0]?.[0]).toMatchObject({
			email: "lead@example.com",
			path: "/lp/operate",
			placement: "lp_operate_hero",
		});
		const person = fetchMock.mock.calls.find(([url]) =>
			url.includes("attio.com/v2/objects")
		);
		expect(JSON.parse(person?.[1].body).data.values).not.toHaveProperty("name");
	});

	it("records the German request with contact details and safe attribution", async () => {
		const campaign = {
			offer: "launch",
			locale: "de",
			phone: " +49 123 456 ",
			currentWebsite: "example.com/?a=1&b=<script>",
			utmSource: " search\r\n partner ",
			utmMedium: "cpc",
			utmCampaign: "a".repeat(150),
			utmContent: "A & B",
		} as const;
		await expect(
			caller().submit({ ...VALID, campaign, website: "", elapsedMs: 2000 })
		).resolves.toEqual({ success: true, accepted: true });
		expect(insertValuesMock).toHaveBeenCalledOnce();
		expect(insertValuesMock).toHaveBeenCalledWith({
			email: "lead@example.com",
			eventType: "contact",
			placement: "lp_launch_request",
			path: "/lp/launch/request",
			topic: "Website-Konzept",
		});
		const email = JSON.parse(fetchMock.mock.calls[0]?.[1].body);
		const note = JSON.parse(fetchMock.mock.calls[2]?.[1].body).data;
		expect(email.subject).toBe("Ada Lovelace - Website-Konzept");
		expect(email.html).toContain("example.com/?a=1&amp;b=&lt;script&gt;");
		expect(email.html).toContain("A &amp; B");
		expect(email.html).not.toContain("<script>");
		expect(note.title).toBe("Website-Konzept");
		for (const text of [email.text, note.content]) {
			expect(text).toContain("Service: Website-Konzept");
			expect(text).toContain("Source: /lp/launch/request");
			expect(text).toContain("Locale: de");
			expect(text).toContain("Phone: +49 123 456");
			expect(text).toContain("Current website: example.com/?a=1&b=<script>");
			expect(text).toContain("utm_source: search partner");
			expect(text).toContain("utm_medium: cpc");
			expect(text).toContain(`utm_campaign: ${"a".repeat(120)}\n`);
			expect(text).toContain("utm_content: A & B");
		}
	});

	it.each([
		["operate", "Software concept"],
		["automate", "Automation concept"],
	] as const)("derives the English %s source without optional fields", async (offer, topic) => {
		await expect(
			caller().submit({
				name: VALID.name,
				email: VALID.email,
				campaign: { offer, locale: "en" },
			})
		).resolves.toEqual({ success: true, accepted: true });
		expect(insertValuesMock).toHaveBeenCalledWith(
			expect.objectContaining({
				placement: `lp_${offer}_request`,
				path: `/en/lp/${offer}/request`,
				topic,
			})
		);
		const email = JSON.parse(fetchMock.mock.calls[0]?.[1].body);
		expect(email.text).not.toContain("Phone:");
		expect(email.text).not.toContain("utm_");
	});

	it.each([
		{ offer: "unknown" },
		{ locale: "fr" },
		{ phone: "1".repeat(51) },
		{ currentWebsite: "a".repeat(501) },
	])("rejects invalid campaign data %o before sending", async (fields) => {
		await expect(
			caller().submit({
				...VALID,
				// @ts-expect-error Exercise invalid offer and locale values from the wire.
				campaign: { offer: "launch", locale: "de", ...fields },
			})
		).rejects.toMatchObject({ code: "BAD_REQUEST" });
		expect(fetchMock).not.toHaveBeenCalled();
		expect(insertValuesMock).not.toHaveBeenCalled();
	});

	it.each([
		{ website: "spam" },
		{ elapsedMs: 1999 },
	])("silently discards campaign spam %o without accepting a conversion", async (spam) => {
		await expect(
			caller().submit({
				...VALID,
				...spam,
				campaign: { offer: "launch", locale: "de" },
			})
		).resolves.toStrictEqual({ success: true });
		expect(fetchMock).not.toHaveBeenCalled();
		expect(insertValuesMock).not.toHaveBeenCalled();
	});

	it.each([
		VALID,
		{ ...VALID, campaign: { offer: "launch", locale: "de" } },
	] as const)("fails and records no lead when the email cannot be sent (%#)", async (input) => {
		fetchMock.mockResolvedValue(new Response("nope", { status: 500 }));
		await expect(caller().submit(input)).rejects.toMatchObject({
			code: "INTERNAL_SERVER_ERROR",
		});
		expect(insertValuesMock).not.toHaveBeenCalled();
	});
});
