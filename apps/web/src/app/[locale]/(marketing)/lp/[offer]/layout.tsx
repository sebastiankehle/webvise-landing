import type { ReactNode } from "react";
import {
	type CampaignProps,
	offers,
	selection,
} from "@/components/campaign/campaign";
import Logo from "@/components/logo";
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
		<div className="flex flex-col">
			{/* The site header sits outside the one-pixel borders of main. */}
			<header className="sticky top-0 z-30 -mx-px border-grid-line border-b bg-background">
				<GridContainer className="flex h-16 items-center justify-between lg:h-[72px]">
					<CampaignSiteLink
						aria-label={de ? "webvise Startseite" : "webvise home"}
						className="inline-flex min-h-11 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
						href="/"
					>
						<Logo animated className="h-[17px] w-auto" />
					</CampaignSiteLink>
					<div
						className="group/actions flex items-center gap-4"
						id="campaign-actions"
					>
						<LanguageSwitcher className="max-sm:group-has-[button]/actions:hidden [&_a]:text-base" />
					</div>
				</GridContainer>
			</header>
			{children}
		</div>
	);
}
