import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { ActionArrow, ArrowLink } from "@/components/marketing/action";
import Closing from "@/components/marketing/home/closing";
import ProjectScene, {
	ProjectSceneDescription,
} from "@/components/marketing/home/scenes/project-scene";
import {
	hasProjectScene,
	projectSceneControls,
} from "@/components/marketing/home/scenes/project-scene-slugs";
import PageShot from "@/components/marketing/page-shot";
import { ScenePlayer } from "@/components/marketing/scene-player";
import {
	ConstructedGrid,
	GridContainer,
} from "@/components/marketing/section-wrapper";
import { H1, H3 } from "@/components/ui/typography";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { industries, industryCover } from "@/data/industries";
import { Link } from "@/i18n/navigation";
import { type LocaleParams, pinLocale } from "@/i18n/static-locale";
import { gridSize } from "@/lib/grid-size";
import {
	generateAlternates,
	localizedUrl,
	shareImage,
	shareTitle,
	tabTitle,
} from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: LocaleParams;
}): Promise<Metadata> {
	await pinLocale(params);
	const [t, locale] = await Promise.all([
		getTranslations("industries"),
		getLocale(),
	]);
	const title = t("indexTitle");
	const description = t("indexLead");
	return {
		title: tabTitle(title),
		description,
		alternates: generateAlternates("/industries", locale),
		openGraph: {
			title: shareTitle(title),
			description,
			siteName: "webvise",
			url: localizedUrl("/industries", locale),
			images: [shareImage(title)],
		},
	};
}

/** The fields webvise has built for, each opened by its proof project. */
export default async function IndustriesPage({
	params,
}: {
	params: LocaleParams;
}) {
	await pinLocale(params);
	const [t, locale] = await Promise.all([
		getTranslations("industries"),
		getLocale(),
	]);

	return (
		<>
			<section className="relative pt-12 pb-16 md:pt-20 md:pb-24">
				<ConstructedGrid variant="page" />
				<GridContainer>
					<div className="stagger-visible">
						<H1 className="max-w-[18ch]">{t("indexTitle")}</H1>
						<p className="mt-6 max-w-[58ch] text-foreground text-lg leading-[1.6]">
							{t("indexLead")}
						</p>
						<div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
							{industries.map((industry, index) => {
								const cover = industryCover(industry, locale);
								const project = cover
									? undefined
									: getCaseStudyBySlug(industry.proof[0], locale);
								return (
									// The scene's buttons sit beside the link, over the picture's corner
									<ScenePlayer
										className="flex min-w-0"
										controls={
											project ? projectSceneControls(project.slug, true) : false
										}
										key={industry.slug}
										mobile="full"
									>
										<Link
											aria-describedby={
												project && hasProjectScene(project.slug)
													? `industry-scene-${industry.slug}`
													: undefined
											}
											className="group/arrow flex min-w-0 flex-1 flex-col rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] outline-none transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(14,18,23,0.1),0_28px_56px_-32px_rgba(14,18,23,0.45)] focus-visible:ring-2 focus-visible:ring-ring/70 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
											href={{
												pathname: "/industries/[slug]",
												params: { slug: industry.slug },
											}}
										>
											<div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-foreground/[0.04]">
												{cover && (
													<PageShot
														alt=""
														preload={index < 3}
														sizes={`(min-width:1024px) ${gridSize(396)}, (min-width:768px) 44vw, 95vw`}
														src={cover}
													/>
												)}
												{project && hasProjectScene(project.slug) && (
													<ProjectScene
														inLink
														opening={
															project.cardImage ?? project.coverImage ?? ""
														}
														priority={index < 3}
														sizes={`(min-width: 1322px) ${gridSize(396)}, (min-width: 1024px) calc(33.34vw - 46px), (min-width: 768px) calc(50vw - 51px), calc(100vw - 66px)`}
														slug={project.slug}
													/>
												)}
											</div>
											<div className="flex flex-1 flex-col px-4 pt-4 pb-3 md:px-5">
												{/* The spaces keep the link's name in words */}
												<div className="text-brand-readable text-sm">
													{t(`items.${industry.slug}.name`)}
												</div>{" "}
												<H3 className="mt-1.5 text-xl leading-snug">
													{t(`items.${industry.slug}.task`)}
												</H3>{" "}
												<span className="mt-5 inline-flex items-center gap-1.5 text-base text-foreground">
													{t("more")}
													<ActionArrow />
												</span>
											</div>
										</Link>
										{project && hasProjectScene(project.slug) && (
											<ProjectSceneDescription
												id={`industry-scene-${industry.slug}`}
												slug={project.slug}
											/>
										)}
									</ScenePlayer>
								);
							})}
						</div>
						<div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-foreground/10 border-t pt-8 md:mt-16">
							<div className="max-w-[56ch]">
								<H3>{t("other.title")}</H3>
								<p className="mt-2 text-base text-muted-foreground leading-[1.6]">
									{t("other.body")}
								</p>
							</div>
							<ArrowLink href="/book">{t("yours.title")}</ArrowLink>
						</div>
					</div>
				</GridContainer>
			</section>
			<Closing />
		</>
	);
}
