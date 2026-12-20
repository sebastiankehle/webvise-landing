import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import BookCall from "@/components/marketing/book-call";
import BookNext from "@/components/marketing/book-next";
import { FaqList } from "@/components/marketing/faq-list";
import Voices from "@/components/marketing/home/voices";
import SectionWrapper, {
	ConstructedGrid,
	GridContainer,
} from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { H1, H2, inlineLinkClassName, Lead } from "@/components/ui/typography";
import { socials } from "@/data/socials";
import { Link } from "@/i18n/navigation";
import { type LocaleParams, pinLocale } from "@/i18n/static-locale";
import { generateAlternates, localizedUrl, shareImage } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: LocaleParams;
}): Promise<Metadata> {
	await pinLocale(params);
	const [t, locale] = await Promise.all([getTranslations("book"), getLocale()]);

	return {
		title: t("meta.title"),
		description: t("meta.description"),
		alternates: generateAlternates("/book", locale),
		openGraph: {
			title: t("meta.title"),
			description: t("meta.description"),
			siteName: "webvise",
			url: localizedUrl("/book", locale),
			images: [shareImage(t("meta.title"))],
		},
	};
}

export default async function BookPage({ params }: { params: LocaleParams }) {
	await pinLocale(params);
	const [t, footer, tf, nav] = await Promise.all([
		getTranslations("book"),
		getTranslations("footer"),
		getTranslations("faq"),
		getTranslations("nav"),
	]);
	const email = footer("address.email");
	const linkedin = socials.find((social) => social.name === "LinkedIn");
	const questionKeys = ["8", "2", "1", "0", "5"];

	return (
		<>
			<section className="relative pt-9 pb-16 md:pt-16 md:pb-20">
				<ConstructedGrid variant="page" />
				<GridContainer>
					<div className="stagger-visible">
						<div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
							<div>
								<H1>{t("title")}</H1>
								<p className="mt-3 max-w-[56ch] text-foreground text-lg leading-[1.55]">
									{t("subtitle")}
								</p>
								<p className="mt-3 text-base text-muted-foreground">
									{t("facts.0")} · {t("facts.1")} · {t("facts.2")}
								</p>
							</div>
							<div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-base leading-[1.6] lg:flex-col">
								<Link className={inlineLinkClassName} href="/about">
									{nav("about")}
								</Link>
								<p className="text-muted-foreground">
									{t("direct.title")}{" "}
									<a className={inlineLinkClassName} href={`mailto:${email}`}>
										{email}
									</a>
								</p>
							</div>
						</div>
						<div className="mt-8 md:mt-10">
							<BookCall />
						</div>
					</div>
				</GridContainer>
			</section>
			<SectionWrapper id="next">
				<BookNext />
			</SectionWrapper>
			<Voices />
			<SectionWrapper id="questions">
				<div className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
					<div className="lg:col-span-4">
						<div className="lg:sticky lg:top-28">
							<H2>{t("direct.title")}</H2>
							<Lead className="mt-4">{t("direct.body")}</Lead>
							<ul className="mt-6 grid gap-2 text-base">
								<li>
									<a className={inlineLinkClassName} href={`mailto:${email}`}>
										{email}
									</a>
								</li>
								{linkedin && (
									<li>
										<a
											className={inlineLinkClassName}
											href={linkedin.href}
											rel="noopener noreferrer"
											target="_blank"
										>
											{linkedin.name}
										</a>
									</li>
								)}
							</ul>
						</div>
					</div>
					<StaggerChildren className="lg:col-span-7 lg:col-start-6">
						<FaqList
							items={questionKeys.map((key) => ({
								question: tf(`items.${key}.question`),
								answer: tf(`items.${key}.answer`),
							}))}
						/>
						<Link
							className={`${inlineLinkClassName} mt-8 inline-flex`}
							href="/faq"
						>
							{tf("hub.linkAll")}
						</Link>
					</StaggerChildren>
				</div>
			</SectionWrapper>
		</>
	);
}
