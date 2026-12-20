import type { ReactNode } from "react";
import {
	type CampaignProps,
	offers,
	selection,
} from "@/components/campaign/campaign";
import Logo from "@/components/logo";
import { CookiePreferencesLink } from "@/components/marketing/cookie-preferences-link";
import LanguageSwitcher, {
	CampaignSiteLink,
} from "@/components/marketing/language-switcher";
import { GridContainer } from "@/components/marketing/section-wrapper";

export function generateStaticParams() {
	return offers.map((offer) => ({ offer }));
}

export default async function CampaignLayout({
	children,
	params,
}: {
	children: ReactNode;
	params: CampaignProps["params"];
}) {
	const { locale } = await selection(params);
	const de = locale === "de";
	return (
		<div className="flex min-h-svh flex-col">
			<header className="sticky top-0 z-30 border-grid-line border-b bg-background">
				<GridContainer className="flex h-[56px] max-w-[1232px] items-center justify-between md:px-12 lg:h-[72px]">
					<CampaignSiteLink
						aria-label={de ? "webvise Startseite" : "webvise home"}
						className="inline-flex min-h-11 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
						href="/"
					>
						<Logo className="h-[17px] md:h-[20px]" />
					</CampaignSiteLink>
					<div
						className="group/actions flex items-center gap-4"
						id="campaign-actions"
					>
						<LanguageSwitcher className="max-sm:group-has-[button]/actions:hidden [&_a]:text-base" />
					</div>
				</GridContainer>
			</header>
			<div className="flex-1">{children}</div>
			<footer className="border-grid-line border-t">
				<GridContainer className="flex max-w-[1232px] flex-wrap items-center justify-center gap-4 py-6 text-base text-muted-foreground sm:justify-between md:px-12 [&_button]:text-base">
					<span className="hidden sm:inline">© webvise</span>
					<div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-6">
						<CampaignSiteLink href="/imprint">
							{de ? "Impressum" : "Imprint"}
						</CampaignSiteLink>
						<CampaignSiteLink href="/privacy">
							{de ? "Datenschutz" : "Privacy"}
						</CampaignSiteLink>
						<CookiePreferencesLink />
					</div>
				</GridContainer>
			</footer>
		</div>
	);
}
