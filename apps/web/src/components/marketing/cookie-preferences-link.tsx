"use client";

import { useTranslations } from "next-intl";

import { OPEN_CONSENT } from "@/lib/consent";

export function CookiePreferencesLink() {
	const t = useTranslations("consent");

	return (
		<button
			aria-haspopup="dialog"
			className="pointer-coarse:min-h-11 cursor-pointer bg-transparent p-0 text-muted-foreground text-sm outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:underline"
			onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT))}
			type="button"
		>
			{t("preferencesLink")}
		</button>
	);
}
