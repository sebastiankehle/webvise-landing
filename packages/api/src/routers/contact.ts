import { TRPCError } from "@trpc/server";
import { env } from "@webvise-app/env/server";
import { z } from "zod";
import { sendEmail } from "../email/resend";
import { c, emailLayout, escapeHtml, s, tableRow } from "../email/template";
import { rateLimitedProcedure, router } from "../index";
import { recordLead } from "../services/leads";

const CONCEPTS = {
	launch: { de: "Website-Konzept", en: "Website concept" },
	operate: { de: "Software-Konzept", en: "Software concept" },
	automate: { de: "Automatisierungskonzept", en: "Automation concept" },
};

const WHITESPACE = /[\s\p{Cc}\p{Cf}]+/gu;
function singleLine(value: string) {
	return value.replace(WHITESPACE, " ").trim();
}

// A long tracking parameter should never prevent a real request.
const attribution = z
	.string()
	.transform((value) => singleLine(value.slice(0, 120)))
	.optional();

const campaignSchema = z.object({
	offer: z.enum(["launch", "operate", "automate"]),
	locale: z.enum(["de", "en"]),
	inline: z.boolean().optional(),
	phone: z.string().max(50).transform(singleLine).optional(),
	currentWebsite: z.string().max(500).transform(singleLine).optional(),
	utmSource: attribution,
	utmMedium: attribution,
	utmCampaign: attribution,
	utmContent: attribution,
});

export interface ContactResult {
	accepted?: true;
	success: true;
}

function contactSource(campaign?: z.infer<typeof campaignSchema>) {
	if (!campaign) {
		return { path: "/book", placement: "contact_form", details: [] };
	}
	const path = `${campaign.locale === "en" ? "/en" : ""}/lp/${campaign.offer}${campaign.inline ? "" : "/request"}`;
	const details = Object.entries({
		Source: path,
		Locale: campaign.locale,
		Phone: campaign.phone,
		"Current website": campaign.currentWebsite,
		utm_source: campaign.utmSource,
		utm_medium: campaign.utmMedium,
		utm_campaign: campaign.utmCampaign,
		utm_content: campaign.utmContent,
	}).filter((entry): entry is [string, string] => Boolean(entry[1]));
	return {
		title: CONCEPTS[campaign.offer][campaign.locale],
		path,
		placement: `lp_${campaign.offer}_${campaign.inline ? "hero" : "request"}`,
		details,
	};
}

function buildContactHtml(data: {
	details: [string, string][];
	name?: string;
	email: string;
	company?: string;
	service?: string;
	message?: string;
	timestamp: string;
}) {
	const name = data.name ? escapeHtml(data.name) : undefined;
	const email = escapeHtml(data.email);
	const company = data.company ? escapeHtml(data.company) : undefined;
	const message = data.message ? escapeHtml(data.message) : null;
	const serviceLabel = data.service ? escapeHtml(data.service) : null;

	const rows = [
		name ? tableRow("Name", name) : "",
		tableRow(
			"Email",
			`<a href="mailto:${email}" style="${s.link}">${email}</a>`
		),
		company ? tableRow("Company", company) : "",
		serviceLabel ? tableRow("Service", serviceLabel) : "",
		...data.details.map(([label, value]) => tableRow(label, escapeHtml(value))),
		tableRow("Received", data.timestamp),
	].join("");

	return emailLayout({
		label: "New Inquiry",
		content: `
      <h1 style="${s.h1}">${name ?? email}${company ? ` · ${company}` : ""}</h1>
      ${serviceLabel ? `<p style="${s.label};color:${c.brand};margin-bottom:20px">${serviceLabel}</p>` : '<div style="margin-bottom:20px"></div>'}
      <table style="border-collapse:collapse;width:100%">${rows}</table>
      ${
				message
					? `
      <hr style="${s.hr}">
      <p style="${s.label}">Message</p>
      <p style="margin:0;font-size:14px;color:#0e1217;line-height:1.6;white-space:pre-wrap">${message}</p>`
					: ""
			}
      <div style="margin:24px 0 0">
        <a href="mailto:${email}?subject=Re: Your webvise inquiry" style="${s.button}">Reply to ${data.name ? escapeHtml(data.name.split(" ")[0] ?? data.name) : email}</a>
      </div>`,
	});
}

const contactProcedure = rateLimitedProcedure({
	name: "contact",
	maxRequests: 3,
	windowMs: 60_000,
});

// Submissions faster than this are almost certainly bots, not humans typing.
const MIN_FILL_MS = 2000;

export const contactRouter = router({
	submit: contactProcedure
		.input(
			z
				.object({
					name: z.string().min(1).max(200).optional(),
					email: z.string().email().max(200),
					company: z.string().max(200).optional(),
					service: z.string().max(100).optional(),
					message: z.string().max(5000).optional(),
					campaign: campaignSchema.optional(),
					// Anti-spam: honeypot field + time-to-submit. Never set by real users.
					website: z.string().max(200).optional(),
					elapsedMs: z.number().nonnegative().optional(),
				})
				.refine((value) => value.name || value.campaign, {
					path: ["name"],
					message: "Name is required outside campaign requests",
				})
		)
		.mutation(async ({ input }): Promise<ContactResult> => {
			// Honeypot tripped or form submitted impossibly fast: silently accept
			// and discard so the bot believes it succeeded and stops retrying.
			if (
				input.website ||
				(input.elapsedMs !== undefined && input.elapsedMs < MIN_FILL_MS)
			) {
				return { success: true };
			}

			const contactEmail = env.CONTACT_EMAIL_TO;
			const timestamp = new Date().toLocaleString("en-GB", {
				dateStyle: "long",
				timeStyle: "short",
				timeZone: "Europe/Berlin",
			});
			const { title, path, placement, details } = contactSource(input.campaign);
			const serviceLabel = title ?? input.service;
			const detailLines = details.map(([label, value]) => `${label}: ${value}`);

			const sender = input.name ?? input.email;
			const subject = [
				input.company ? `${sender} (${input.company})` : sender,
				serviceLabel ? `- ${serviceLabel}` : null,
			]
				.filter(Boolean)
				.join(" ");

			const result = await sendEmail({
				label: "contact",
				from: "webvise <noreply@webvise.io>",
				to: contactEmail,
				replyTo: input.email,
				subject,
				html: buildContactHtml({
					name: input.name,
					email: input.email,
					company: input.company,
					service: serviceLabel,
					details,
					message: input.message,
					timestamp,
				}),
				text: [
					input.name
						? `From: ${input.name} <${input.email}>`
						: `From: ${input.email}`,
					input.company ? `Company: ${input.company}` : null,
					serviceLabel ? `Service: ${serviceLabel}` : null,
					...detailLines,
					`Received: ${timestamp}`,
					input.message ? `\n${input.message}` : null,
				]
					.filter(Boolean)
					.join("\n"),
			});

			if (!result.ok) {
				throw new TRPCError({
					code: "INTERNAL_SERVER_ERROR",
					message:
						result.reason === "not_configured"
							? "Email service not configured"
							: "Failed to send email",
				});
			}

			await recordLead({
				type: "contact",
				email: input.email,
				name: input.name,
				placement,
				path,
				topic: serviceLabel ?? null,
				note: {
					title: title ?? "Website contact form",
					content: [
						`Email: ${input.email}`,
						input.company ? `Company: ${input.company}` : null,
						serviceLabel ? `Service: ${serviceLabel}` : null,
						...detailLines,
						input.message ? `\n${input.message}` : null,
					]
						.filter(Boolean)
						.join("\n"),
				},
			});

			return input.campaign
				? { success: true, accepted: true }
				: { success: true };
		}),
});
