import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import Logo from "@/components/logo";
import { assistantMarks } from "@/components/marketing/assistant-marks";
import { ClaudeCodeBadge } from "@/components/marketing/claude-code-badge";
import { CookiePreferencesLink } from "@/components/marketing/cookie-preferences-link";
import {
	FILM_CREDITS_ID,
	FILM_CREDITS_SLUG,
} from "@/components/marketing/film-credits";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { OpenAiPartnerBadge } from "@/components/marketing/openai-partner-badge";
import { marketingSurfaceClassName } from "@/components/marketing/section-wrapper";
import { SocialIconButton } from "@/components/marketing/social-icon-button";
import ThemeSwitcher from "@/components/marketing/theme-switcher";
import { freeTools } from "@/data/free-tools";
import { industries } from "@/data/industries";
import { offeringGroups } from "@/data/offerings";
import { socials } from "@/data/socials";
import { Link } from "@/i18n/navigation";

const linkClassName =
	"inline-block text-foreground/75 text-sm outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:underline focus-visible:underline-offset-4 pointer-coarse:py-2";

/** Assistants that take a question in the link, so a visitor can ask one
 * about webvise in a click. */
const assistants = [
	{ name: "ChatGPT", url: "https://chatgpt.com/?q=" },
	{ name: "Claude", url: "https://claude.ai/new?q=" },
	{ name: "Google AI", url: "https://www.google.com/search?udm=50&q=" },
	{ name: "Perplexity", url: "https://www.perplexity.ai/search?q=" },
];
const factKeys = ["0", "1"];
const chipClassName =
	"inline-flex h-9 pointer-coarse:h-11 items-center gap-1.5 rounded-sm px-3 text-sm";

function FooterColumn({
	children,
	title,
}: {
	children: ReactNode;
	title: string;
}) {
	return (
		<div>
			<h2 className="text-muted-foreground text-sm">{title}</h2>
			<ul className="mt-4 grid gap-2.5 pointer-coarse:gap-0">{children}</ul>
		</div>
	);
}

export default async function Footer({ ctaBanner }: { ctaBanner?: ReactNode }) {
	const [t, tn, tb, ts, th, ti, tt] = await Promise.all([
		getTranslations("footer"),
		getTranslations("nav"),
		getTranslations("blog.newsletter"),
		getTranslations("services"),
		getTranslations("home.hero"),
		getTranslations("industries"),
		getTranslations("freeTools"),
	]);
	const year = new Date().getFullYear();
	const email = t("address.email");
	const question = encodeURIComponent(t("askAi.prompt"));

	return (
		<footer className={marketingSurfaceClassName("inverted")}>
			{ctaBanner}

			<div className="@container/foot mx-auto max-w-(--site-width) px-6 pt-16 pb-12 md:pt-20">
				<div className="grid @min-[61rem]/foot:grid-cols-12 grid-cols-1 gap-x-5 gap-y-12">
					<div className="@min-[61rem]/foot:col-span-4">
						<Link
							className="inline-flex items-center gap-2 py-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
							href="/"
						>
							<Logo animated className="h-[17px] w-auto" />
						</Link>
						<p className="mt-3 max-w-[34ch] text-foreground/75 text-sm leading-6">
							{t("tagline")}
						</p>
						<p className="mt-1 text-foreground/75 text-sm leading-6">
							{t("locations")}
						</p>
						<NewsletterForm
							buttonLabel={tb("button")}
							error={tb("error")}
							placeholder={tb("placeholder")}
							success={tb("success")}
							title={tb("divider")}
						/>
					</div>

					<div className="@min-[61rem]/foot:col-span-8 @min-[61rem]/foot:col-start-5 grid @min-[37rem]/foot:grid-cols-3 @min-[77rem]/foot:grid-cols-5 grid-cols-2 gap-x-6 gap-y-10 hyphens-auto [overflow-wrap:anywhere]">
						<FooterColumn title={t("sections.services")}>
							{offeringGroups.map((group) => (
								<li key={group.key}>
									<Link
										className={linkClassName}
										href={{
											pathname: "/services",
											hash: group.key,
										}}
										prefetch={false}
									>
										{ts(`groups.${group.key}.line`)}
									</Link>
								</li>
							))}
							<li>
								<Link className={linkClassName} href="/services">
									{t("allServices")}
								</Link>
							</li>
						</FooterColumn>
						<FooterColumn title={t("sections.industries")}>
							{industries.map((industry) => (
								<li key={industry.slug}>
									<Link
										className={linkClassName}
										href={{
											pathname: "/industries/[slug]",
											params: { slug: industry.slug },
										}}
									>
										{ti(`items.${industry.slug}.name`)}
									</Link>
								</li>
							))}
						</FooterColumn>
						<FooterColumn title={t("sections.company")}>
							<li>
								<Link className={linkClassName} href="/case-studies">
									{t("links.caseStudies")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/about">
									{t("links.about")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/blog">
									{t("links.blog")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/faq">
									{t("links.faq")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/media">
									{t("links.media")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/brand">
									{t("links.brand")}
								</Link>
							</li>
							<li>
								<Link className={linkClassName} href="/book">
									{tn("bookCall")}
								</Link>
							</li>
						</FooterColumn>
						<FooterColumn title={t("sections.freeTools")}>
							{freeTools.map((tool) => (
								<li key={tool.key}>
									<Link className={linkClassName} href={tool.href}>
										{tt(`items.${tool.key}.title`)}
									</Link>
								</li>
							))}
							<li>
								<Link className={linkClassName} href="/tools">
									{t("allTools")}
								</Link>
							</li>
						</FooterColumn>
						<div className="@min-[77rem]/foot:grid contents @min-[77rem]/foot:content-start @min-[77rem]/foot:gap-6">
							<FooterColumn title={t("sections.contact")}>
								<li>
									<a className={linkClassName} href={`mailto:${email}`}>
										{email}
									</a>
								</li>
								<li className="text-foreground/75 text-sm">
									{t("address.street")}
								</li>
								<li className="text-foreground/75 text-sm">
									{t("address.city")}
								</li>
							</FooterColumn>
							<FooterColumn title={t("sections.enquiries")}>
								{offeringGroups.map(({ key }) => (
									<li key={key}>
										<Link
											className={linkClassName}
											href={{ pathname: "/lp/[offer]", params: { offer: key } }}
											prefetch={false}
										>
											{t(`enquiries.${key}`)}
										</Link>
									</li>
								))}
							</FooterColumn>
						</div>
					</div>
				</div>

				<div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
					<div className="flex flex-wrap items-center gap-x-4 gap-y-3">
						<p className="text-foreground/75 text-sm">{t("askAi.label")}</p>
						<ul className="flex flex-wrap gap-2">
							{assistants.map((assistant) => (
								<li key={assistant.name}>
									<a
										className={`${chipClassName} border border-foreground/15 text-foreground outline-none transition-colors duration-150 hover:bg-foreground/[0.08] focus-visible:ring-2 focus-visible:ring-ring/70`}
										href={`${assistant.url}${question}`}
										rel="noopener noreferrer"
										target="_blank"
									>
										<svg
											aria-hidden="true"
											className="size-4"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d={assistantMarks[assistant.name]} />
										</svg>
										{assistant.name}
									</a>
								</li>
							))}
						</ul>
					</div>
					<ul className="flex flex-wrap gap-x-5 gap-y-1 text-foreground/75 text-sm md:gap-2 md:text-foreground">
						{factKeys.map((key) => (
							<li
								className="md:inline-flex md:h-9 md:items-center md:rounded-sm md:px-3 md:text-foreground/75 md:ring-1 md:ring-foreground/15 md:ring-inset"
								key={key}
							>
								{th(`facts.${key}`)}
							</li>
						))}
					</ul>
				</div>

				<div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
					<div className="flex items-center gap-1">
						{socials.map((social) => (
							<SocialIconButton
								href={social.href}
								key={social.name}
								label={social.name}
							>
								{social.icon}
							</SocialIconButton>
						))}
						<ThemeSwitcher variant="compact" />
					</div>
					<div className="flex items-center gap-6">
						<OpenAiPartnerBadge className="w-[116px]" />
						<ClaudeCodeBadge />
					</div>
				</div>

				<div className="mt-8 flex flex-col gap-4 text-muted-foreground text-sm md:flex-row md:items-center md:justify-between md:pr-20 min-[90rem]:pr-0">
					<p>{t("legal.copyright", { year })}</p>
					<div className="flex flex-wrap gap-x-6 gap-y-2">
						<Link
							className="pointer-coarse:py-3 outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground"
							href="/privacy"
						>
							{t("legal.privacy")}
						</Link>
						<Link
							className="pointer-coarse:py-3 outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground"
							href="/terms"
						>
							{t("legal.terms")}
						</Link>
						<Link
							className="pointer-coarse:py-3 outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground"
							href="/imprint"
						>
							{t("legal.imprint")}
						</Link>
						<Link
							className="pointer-coarse:py-3 outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground"
							href={{
								pathname: "/case-studies/[slug]",
								params: { slug: FILM_CREDITS_SLUG },
								hash: FILM_CREDITS_ID,
							}}
						>
							{t("legal.filmCredits")}
						</Link>
						<CookiePreferencesLink />
					</div>
				</div>
			</div>
		</footer>
	);
}
