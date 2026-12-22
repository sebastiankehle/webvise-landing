import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { ActionArrow } from "@/components/marketing/action";
import Closing from "@/components/marketing/home/closing";
import { IntentLink } from "@/components/marketing/intent-link";
import {
	ConstructedGrid,
	GridContainer,
} from "@/components/marketing/section-wrapper";
import ToolPicture from "@/components/marketing/tool-picture";
import { H1, H3 } from "@/components/ui/typography";
import { freeTools } from "@/data/free-tools";
import { type LocaleParams, pinLocale } from "@/i18n/static-locale";
import { generateAlternates, localizedUrl, shareImage } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: LocaleParams;
}): Promise<Metadata> {
	await pinLocale(params);
	const [t, locale] = await Promise.all([
		getTranslations("freeTools"),
		getLocale(),
	]);
	const title = t("meta.title");
	const description = t("meta.description");
	return {
		title,
		description,
		alternates: generateAlternates("/tools", locale),
		openGraph: {
			title: `${title} | webvise`,
			description,
			siteName: "webvise",
			url: localizedUrl("/tools", locale),
			images: [shareImage(title)],
		},
	};
}

/** Every free tool on the site, one card each. */
export default async function ToolsPage({ params }: { params: LocaleParams }) {
	await pinLocale(params);
	const t = await getTranslations("freeTools");

	return (
		<>
			<section className="relative pt-12 pb-16 md:pt-20 md:pb-24">
				<ConstructedGrid variant="page" />
				<GridContainer>
					<div className="stagger-visible">
						<H1 className="max-w-[18ch]">{t("title")}</H1>
						<p className="mt-6 max-w-[58ch] text-foreground text-lg leading-[1.6]">
							{t("lead")}
						</p>
						<div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
							{freeTools.map((tool) => (
								<IntentLink
									className="group/arrow grid rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] outline-none transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(14,18,23,0.1),0_28px_56px_-32px_rgba(14,18,23,0.45)] focus-visible:ring-2 focus-visible:ring-ring/70 sm:grid-cols-[1fr_minmax(0,16.5rem)] md:grid-cols-1 xl:grid-cols-[1fr_minmax(0,16.5rem)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
									href={tool.href}
									key={tool.key}
								>
									<div className="flex flex-col p-4 md:p-5">
										<div className="text-brand-readable text-sm">
											{t(`items.${tool.key}.label`)}
										</div>
										<H3 className="mt-1.5 text-xl leading-snug">
											{t(`items.${tool.key}.title`)}
										</H3>
										<p className="mt-3 max-w-[46ch] text-base text-muted-foreground leading-[1.6]">
											{t(`items.${tool.key}.description`)}
										</p>
										<span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-base text-foreground">
											{t("open")}
											<ActionArrow />
										</span>
									</div>
									<div className="h-60 overflow-hidden rounded-[14px] max-sm:order-first md:max-xl:order-first">
										<ToolPicture tool={tool.key} />
									</div>
								</IntentLink>
							))}
						</div>
					</div>
				</GridContainer>
			</section>
			<Closing description={t("other.body")} title={t("other.title")} />
		</>
	);
}
