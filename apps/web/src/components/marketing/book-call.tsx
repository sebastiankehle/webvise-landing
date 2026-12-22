"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { inlineLinkClassName } from "@/components/ui/typography";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const CAL_NAMESPACE = "book";
const CAL_LINK = "webvise/30min";

/** The one way to the discovery call: pick a time in the calendar. */
export default function BookCall() {
	const t = useTranslations("book");
	const { resolvedTheme } = useTheme();
	const [fallback, setFallback] = useState(false);

	useEffect(() => {
		let active = true;
		const slow = window.setTimeout(() => setFallback(true), 6000);
		const ready = () => {
			window.clearTimeout(slow);
			setFallback(false);
		};
		const failed = () => setFallback(true);
		const booked = () => track("book_call_booked");
		let api: Awaited<ReturnType<typeof getCalApi>> | undefined;
		getCalApi({ namespace: CAL_NAMESPACE })
			.then((cal) => {
				if (!active) {
					return;
				}
				api = cal;
				cal("ui", { hideEventTypeDetails: false });
				cal("on", { action: "linkReady", callback: ready });
				cal("on", { action: "linkFailed", callback: failed });
				cal("on", { action: "bookingSuccessful", callback: booked });
			})
			.catch(() => {
				if (active) {
					failed();
				}
			});
		return () => {
			active = false;
			window.clearTimeout(slow);
			api?.("off", { action: "linkReady", callback: ready });
			api?.("off", { action: "linkFailed", callback: failed });
			api?.("off", { action: "bookingSuccessful", callback: booked });
		};
	}, []);

	return (
		<section
			aria-label={t("calendar.title")}
			className="surface-card p-2 md:p-5"
		>
			{fallback && (
				<p className="px-3 py-4 text-center text-base" role="status">
					<a
						className={inlineLinkClassName}
						href={`https://cal.com/${CAL_LINK}`}
						rel="noopener noreferrer"
						target="_blank"
					>
						{t("calendar.direct")}
					</a>
				</p>
			)}
			<div
				className={cn(
					"overflow-hidden rounded-[10px] bg-card",
					!fallback && "min-h-[620px]"
				)}
			>
				<Cal
					calLink={CAL_LINK}
					config={{
						layout: "month_view",
						theme: resolvedTheme === "dark" ? "dark" : "light",
					}}
					namespace={CAL_NAMESPACE}
					style={{ width: "100%", height: "100%" }}
				/>
			</div>
		</section>
	);
}
