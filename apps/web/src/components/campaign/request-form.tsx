"use client";

import { TRPCClientError } from "@trpc/client";
import { Check, Loader2 } from "lucide-react";
import {
	type FormEvent,
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";
import { z } from "zod";
import { ActionArrow, actionVariants } from "@/components/marketing/action";
import { CampaignSiteLink } from "@/components/marketing/language-switcher";
import { Input } from "@/components/ui/input";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { trpcClient } from "@/utils/trpc";
import type { Language, Offer } from "./campaign";

const copy = {
	de: {
		email: "Ihre E-Mail-Adresse",
		sending: "Wird gesendet …",
		reply: "Sie erhalten einen Terminvorschlag per E‑Mail.",
		documentReply: "Terminvorschlag per E‑Mail. Eine Beschreibung genügt.",
		privacy: "Datenschutz",
		invalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
		error:
			"Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
		limit: "Bitte versuchen Sie es in einer Minute erneut.",
		thanks: "Vielen Dank für Ihre Anfrage.",
		next: "Ich sende Ihnen per E‑Mail einen Terminvorschlag. Für das Gespräch genügt eine kurze Beschreibung Ihres Vorhabens.",
	},
	en: {
		email: "Your email address",
		sending: "Sending…",
		reply: "I’ll email you a time for our call.",
		documentReply: "I’ll email you a time. No documents needed.",
		privacy: "Privacy",
		invalid: "Please enter a valid email address.",
		error: "Your request didn’t go through. Please try again.",
		limit: "Please try again in a minute.",
		thanks: "Thank you for your enquiry.",
		next: "I’ll email you to arrange our first call. A brief description of your project is all you need to bring.",
	},
};
type Status = "idle" | "invalid" | "pending" | "error" | "limit" | "sent";

// Wait out the contact router's minimum fill time when a browser autofills.
async function elapsedSince(start: number) {
	const remaining = 2000 - (performance.now() - start);
	if (remaining > 0) {
		await new Promise((resolve) =>
			window.setTimeout(resolve, Math.ceil(remaining))
		);
	}
	return Math.round(performance.now() - start);
}

function submitError(error: unknown) {
	return error instanceof TRPCClientError &&
		error.data?.code === "TOO_MANY_REQUESTS"
		? "limit"
		: "error";
}

interface Props {
	benefit: string;
	inline?: boolean;
	locale: Language;
	offer: Offer;
	query: Record<string, string>;
	title: string;
}

type Delivery = Promise<"sent" | "error" | "limit">;

// A language change keeps the original request in flight. Its analytics run once.
// Never put contact details in URLs, analytics or browser storage.
let translating:
	| { path: string; email: string; delivery: Delivery | null; started: boolean }
	| undefined;

export function RequestForm({
	benefit,
	inline = false,
	locale,
	offer,
	query,
	title,
}: Props) {
	const t = copy[locale];
	const [ready, setReady] = useState(false);
	const [status, setStatus] = useState<Status>("idle");
	const [startedAt] = useState(() => performance.now());
	const field = useRef<HTMLInputElement>(null);
	const started = useRef(false);
	const delivery = useRef<Delivery | null>(null);
	const sent = status === "sent";
	const error = useRef<HTMLParagraphElement>(null);
	const pending = status === "pending";

	const follow = useCallback((request: Delivery) => {
		delivery.current = request;
		setStatus("pending");
		request.then((outcome) => {
			if (outcome !== "sent") {
				delivery.current = null;
			}
			setStatus(outcome);
		});
	}, []);

	useLayoutEffect(() => {
		const input = field.current;
		if (input && translating?.path === window.location.pathname) {
			input.value = translating.email;
			started.current = translating.started;
			if (translating.delivery) {
				follow(translating.delivery);
			}
		}
		translating = undefined;
		setReady(true);
		return () => {
			const path = `${locale === "de" ? "/en" : ""}/lp/${offer}${inline ? "" : "/request"}`;
			if (window.location.pathname === path) {
				translating = {
					path,
					email: input?.isConnected ? input.value : "",
					started: started.current,
					delivery: delivery.current,
				};
			}
		};
	}, [locale, offer, inline, follow]);

	// A shorter viewport can move the field under the sticky header when the keyboard opens.
	useEffect(() => {
		const viewport = window.visualViewport;
		if (!viewport) {
			return;
		}
		let lastHeight = viewport.height;
		const keepFieldVisible = () => {
			const shrinking = viewport.height < lastHeight;
			lastHeight = viewport.height;
			const input = field.current;
			if (shrinking && input && document.activeElement === input) {
				input.scrollIntoView({ block: "start", behavior: "instant" });
			}
		};
		viewport.addEventListener("resize", keepFieldVisible);
		return () => viewport.removeEventListener("resize", keepFieldVisible);
	}, []);

	useLayoutEffect(() => {
		if (status === "invalid" || status === "error" || status === "limit") {
			error.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
		}
	}, [status]);

	function report(
		event: "campaign_request_started" | "campaign_request_submitted"
	) {
		try {
			track(event, { offer, locale });
		} catch {
			// A blocked analytics script must never cause a retry of an accepted request.
		}
	}

	function start() {
		if (!started.current) {
			started.current = true;
			report("campaign_request_started");
		}
	}

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!ready || delivery.current) {
			return;
		}
		const data = new FormData(event.currentTarget);
		const email = String(data.get("email") ?? "").trim();
		if (!z.email().safeParse(email).success) {
			setStatus("invalid");
			field.current?.focus();
			return;
		}
		start();
		follow(send(email, String(data.get("website") ?? "")));
	}

	async function send(email: string, website: string): Delivery {
		try {
			const result = await trpcClient.contact.submit.mutate({
				email,
				website,
				elapsedMs: await elapsedSince(startedAt),
				campaign: {
					offer,
					locale,
					inline,
					utmSource: query.utm_source,
					utmMedium: query.utm_medium,
					utmCampaign: query.utm_campaign,
					utmContent: query.utm_content,
				},
			});
			if (result.accepted !== true) {
				return "error";
			}
			report("campaign_request_submitted");
			return "sent";
		} catch (error) {
			return submitError(error);
		}
	}

	if (sent) {
		return (
			<div
				className={cn(
					"max-w-[32rem] text-base outline-none",
					!inline && "mx-auto text-center"
				)}
				id="request-sent"
				ref={(node) => node?.focus()}
				role="status"
				tabIndex={-1}
			>
				<p className="inline-flex items-center gap-2 font-medium">
					<Check aria-hidden size={18} />
					{t.thanks}
				</p>
				<p className="mt-1 text-muted-foreground">{t.next}</p>
			</div>
		);
	}
	const problem =
		status === "invalid" || status === "error" || status === "limit"
			? t[status]
			: null;
	return (
		<>
			<form
				aria-busy={pending}
				aria-label={title}
				className={cn(
					"@container w-full text-base sm:max-w-[570px] [@media(scripting:none)]:hidden",
					!inline && "mx-auto max-w-[330px]"
				)}
				method="post"
				noValidate
				onSubmit={submit}
			>
				<div className="flex @min-[29rem]:flex-row flex-col gap-2.5">
					<Input
						aria-describedby={
							problem ? "request-error request-note" : "request-note"
						}
						aria-invalid={status === "invalid"}
						aria-label={t.email}
						autoCapitalize="none"
						autoComplete="email"
						className="ph-no-capture h-[3.25rem] scroll-mt-2 rounded-sm border-foreground/50 px-4 placeholder:text-muted-foreground"
						enterKeyHint="send"
						id="request-email"
						inputMode="email"
						maxLength={200}
						name="email"
						onChange={() => {
							start();
							if (problem) {
								setStatus("idle");
							}
						}}
						placeholder={t.email}
						readOnly={pending}
						ref={field}
						required
						spellCheck={false}
						type="email"
					/>
					<input
						aria-hidden="true"
						autoComplete="off"
						className="hidden"
						maxLength={200}
						name="website"
						tabIndex={-1}
					/>
					<button
						className={cn(
							actionVariants({ variant: "ink" }),
							"h-auto min-h-[3.25rem] whitespace-normal @min-[29rem]:px-5 px-4 leading-tight shadow-[0_3px_8px_var(--grid-line-strong)] focus-visible:ring-foreground"
						)}
						disabled={!ready || pending}
						type="submit"
					>
						{pending ? (
							<>
								<Loader2
									aria-hidden
									className="size-4 motion-safe:animate-spin"
								/>
								{t.sending}
							</>
						) : (
							<>
								{title}
								<ActionArrow />
							</>
						)}
					</button>
				</div>
				{problem && (
					<p
						className="mt-2 scroll-mb-2 text-pretty text-center text-destructive text-sm"
						id="request-error"
						ref={error}
						role="alert"
					>
						{problem}
					</p>
				)}
				<div
					className={cn(
						"mt-3 text-center text-muted-foreground text-sm leading-5",
						inline && "@min-[29rem]:text-left"
					)}
				>
					<div className="text-pretty" id="request-note">
						{inline && (
							<span className="block text-foreground/80">{benefit}</span>
						)}
						{offer === "automate" && query.utm_content !== "terminbestaetigung"
							? t.documentReply
							: t.reply}
					</div>
					{!inline && (
						<CampaignSiteLink
							className="inline-flex min-h-11 items-center underline underline-offset-4"
							href="/privacy"
							rel="noopener noreferrer"
							target="_blank"
						>
							{t.privacy}
						</CampaignSiteLink>
					)}
				</div>
			</form>
			{inline && <ScrolledRequest locale={locale} />}
			<noscript>
				<a className="underline" href="mailto:mail@webvise.io">
					mail@webvise.io
				</a>
			</noscript>
		</>
	);
}

function ScrolledRequest({ locale }: { locale: Language }) {
	const [target, setTarget] = useState<HTMLElement | null>(null);
	useEffect(() => {
		const header = document.getElementById("campaign-actions");
		const form = document.querySelector("#concept form");
		const end = document.getElementById("request");
		if (!(header && form && end && "IntersectionObserver" in window)) {
			return;
		}
		let pastForm = false;
		let atEnd = false;
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.target === form) {
					pastForm = entry.boundingClientRect.bottom <= 0;
				}
				if (entry.target === end) {
					atEnd = entry.isIntersecting;
				}
			}
			setTarget(pastForm && !atEnd ? header : null);
		});
		observer.observe(form);
		observer.observe(end);
		return () => observer.disconnect();
	}, []);
	return target
		? createPortal(
				<RequestButton
					compact
					title={locale === "de" ? "Erstgespräch" : "Get in touch"}
				/>,
				target
			)
		: null;
}

export function RequestButton({
	title,
	compact = false,
}: {
	title: string;
	compact?: boolean;
}) {
	return (
		<button
			className={actionVariants({
				variant: "ink",
				// The sticky shortcut sits inside the page's 5rem scroll padding.
				// Focusing it must not scroll the form back into view and remove it.
				className: compact
					? "h-11 cursor-pointer -scroll-mt-20 px-4 max-[360px]:gap-1 max-[360px]:px-2.5 max-[360px]:text-sm"
					: "h-auto min-h-14 w-full min-w-0 cursor-pointer whitespace-normal @max-[19rem]/offer:px-2 px-5 py-3 @min-[36rem]/offer:text-lg text-base focus-visible:ring-foreground",
			})}
			onClick={() => {
				const input = document.getElementById("request-email");
				input?.focus({ preventScroll: true });
				input?.scrollIntoView({ block: "start", behavior: "instant" });
			}}
			type="button"
		>
			{title}
			<ActionArrow />
		</button>
	);
}
