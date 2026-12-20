"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { actionVariants } from "@/components/marketing/action";
import { IntentLink } from "@/components/marketing/intent-link";
import { usePathname } from "@/i18n/navigation";
import {
	clearAnalyticsStorage,
	readConsent,
	writeConsent,
} from "@/lib/consent";
import { getPostHog } from "@/lib/posthog-client";
import { cn } from "@/lib/utils";

export function ConsentBanner({ inline = false }: { inline?: boolean }) {
	const pathname = usePathname();
	const onRequest = pathname === "/lp/[offer]/request";
	const onLanding = pathname === "/lp/[offer]";
	// On short phones the notice belongs between the form and the artwork.
	if ((onRequest || onLanding) !== inline) {
		return null;
	}
	return <ConsentNotice compact={onLanding} inline={onRequest} />;
}

function ConsentNotice({
	inline,
	compact,
}: {
	inline: boolean;
	compact: boolean;
}) {
	const question =
		useLocale() === "de"
			? "Dürfen wir mit Cookies messen, wie diese Seite genutzt wird?"
			: "May we use cookies to measure how people use this page?";
	const t = useTranslations("consent");
	const [visible, setVisible] = useState(false);
	const [closing, setClosing] = useState(false);

	useEffect(() => {
		if (readConsent() === null) {
			setVisible(true);
		}
	}, []);

	if (!visible) {
		return null;
	}

	function dismiss() {
		setClosing(true);
		window.setTimeout(() => setVisible(false), 300);
	}

	function handleAccept() {
		writeConsent("granted");
		getPostHog().then((posthog) => posthog?.capture("consent_accepted"));
		dismiss();
	}

	function handleDecline() {
		writeConsent("denied");
		clearAnalyticsStorage();
		dismiss();
	}

	return (
		<div
			aria-label={t("ariaLabel")}
			aria-live="polite"
			className={cn(
				"motion-reduce:animate-none",
				!(inline || compact) && "site-consent",
				inline
					? "mt-6"
					: "fixed inset-x-0 bottom-0 z-[45] px-4 pb-4 md:inset-x-auto md:right-6 md:bottom-6 md:left-auto md:w-[380px] md:px-0 md:pb-0",
				compact &&
					"@container mx-auto max-w-[660px] px-3 pb-3 md:inset-x-0 md:bottom-4 md:w-full md:px-0 md:pb-0 [@media(max-height:30rem)]:static [@media(max-height:779px)_or_(width<360px)]:max-md:static [@media(max-height:779px)_or_(width<360px)]:max-md:my-4 [@media(max-height:779px)_or_(width<360px)]:max-md:p-0",
				closing
					? "fade-out pointer-events-none animate-out fill-mode-forwards duration-300 ease-in"
					: "fade-in animate-in duration-500 ease-out",
				!compact &&
					(closing ? "slide-out-to-bottom-4" : "slide-in-from-bottom-4")
			)}
			role="dialog"
		>
			<div
				className={cn(
					inline
						? "rounded-[18px] bg-card p-4 ring-1 ring-grid-line sm:p-6 [&_button]:text-base"
						: "rounded-[10px] bg-card p-5 shadow-[0_8px_30px_oklch(0.18_0.012_250/12%)]",
					compact &&
						"grid @min-[35rem]:grid-cols-[1fr_auto] items-center gap-3 p-3 @min-[35rem]:px-4 ring-1 ring-grid-line"
				)}
			>
				{!compact && (
					<p className="font-medium text-base text-foreground [@media(width<30rem)_and_(height<40rem)]:sr-only">
						{t("title")}
					</p>
				)}
				<p
					className={cn(
						"mt-1.5 text-muted-foreground leading-6",
						!inline && "text-sm",
						compact && "mt-0 text-foreground/80 leading-5"
					)}
				>
					{compact ? question : t("body")}{" "}
					<IntentLink
						className="text-foreground underline decoration-foreground/30 underline-offset-4 outline-none transition-colors duration-150 hover:decoration-foreground focus-visible:decoration-foreground"
						href="/privacy"
						rel={inline ? "noopener noreferrer" : undefined}
						target={inline ? "_blank" : undefined}
					>
						{t("privacyLink")}
					</IntentLink>
					.
				</p>
				<div
					className={cn(
						"mt-4 grid grid-cols-2 gap-2 [&_button]:min-h-11",
						compact && "mt-0"
					)}
				>
					<button
						className={actionVariants({ variant: "quiet", size: "md" })}
						onClick={handleDecline}
						type="button"
					>
						{t("decline")}
					</button>
					<button
						className={actionVariants({
							variant: compact ? "quiet" : "ink",
							size: "md",
						})}
						onClick={handleAccept}
						type="button"
					>
						{t("accept")}
					</button>
				</div>
			</div>
		</div>
	);
}
