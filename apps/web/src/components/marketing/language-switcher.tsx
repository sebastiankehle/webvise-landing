"use client";

import { useParams, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";
import { getPathname, Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { normalizeHomepageSectionHash } from "@/lib/homepage-section-href";
import { cn } from "@/lib/utils";

const localeLabels: Record<string, string> = {
	en: "English",
	de: "Deutsch",
};

function rememberLocale(nextLocale: string) {
	// Without the cookie, an English browser asking for German at an
	// unprefixed URL would be sent back to /en.
	// biome-ignore lint/suspicious/noDocumentCookie: Cookie Store API not supported in all browsers yet
	document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; SameSite=Lax`;
}

// Campaign links set the page language independently of the visitor's cookie.
export function CampaignSiteLink(
	props: Pick<
		ComponentProps<"a">,
		"aria-label" | "children" | "className" | "rel" | "target"
	> & {
		href: "/" | "/privacy" | "/imprint";
	}
) {
	const locale = useLocale();
	return (
		<Link {...props} onClick={() => rememberLocale(locale)} prefetch={false} />
	);
}

interface LanguageSwitcherProps {
	className?: string;
	id?: string;
}

export default function LanguageSwitcher({
	className,
	id,
}: LanguageSwitcherProps) {
	const locale = useLocale();
	const pathname = usePathname();
	const router = useRouter();
	const params = useParams<Record<string, string | string[]>>();

	function pathFor(targetLocale: string) {
		const { locale: _locale, ...routeParams } = params;
		const href =
			Object.keys(routeParams).length > 0
				? { pathname, params: routeParams }
				: pathname;
		return getPathname({
			locale: targetLocale,
			href: href as Parameters<typeof getPathname>[0]["href"],
		});
	}

	function switchLocale(nextLocale: string) {
		if (nextLocale === locale) {
			return;
		}

		const sectionHash = normalizeHomepageSectionHash(window.location.hash);
		const hash = sectionHash ? `#${sectionHash}` : "";
		const newUrl = `${pathFor(nextLocale)}${window.location.search}${hash}`;

		rememberLocale(nextLocale);
		// The request form hands its draft to the translated page in memory.
		if (pathname === "/lp/[offer]/request" || pathname === "/lp/[offer]") {
			router.push(newUrl as Parameters<typeof router.push>[0], {
				scroll: false,
			});
			return;
		}
		window.location.href = newUrl;
	}

	return (
		// Two languages need no menu: both are in view, the current one is set.
		<div
			className={cn(
				"inline-flex h-9 items-center rounded-full border border-foreground/15 p-0.5 text-sm",
				className
			)}
			id={id}
		>
			{routing.locales.map((loc) => (
				// A real link, so crawlers find each page's other language.
				<a
					aria-current={locale === loc ? "true" : undefined}
					className={cn(
						"relative inline-flex h-[1.875rem] items-center rounded-full px-3 font-medium outline-none transition-colors duration-150 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[7px] focus-visible:ring-2 focus-visible:ring-ring/70",
						locale === loc
							? "bg-card text-foreground shadow-[0_0_0_1px_rgba(14,18,23,0.08),0_1px_2px_rgba(14,18,23,0.12)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
							: "text-muted-foreground hover:text-foreground"
					)}
					href={pathFor(loc)}
					hrefLang={loc}
					key={loc}
					lang={loc}
					onClick={(event) => {
						// Let a new tab or window open as with any link.
						if (
							event.button !== 0 ||
							event.metaKey ||
							event.ctrlKey ||
							event.shiftKey ||
							event.altKey
						) {
							return;
						}
						event.preventDefault();
						switchLocale(loc);
					}}
				>
					{loc.toUpperCase()}
					<span className="sr-only"> {localeLabels[loc]}</span>
				</a>
			))}
		</div>
	);
}
