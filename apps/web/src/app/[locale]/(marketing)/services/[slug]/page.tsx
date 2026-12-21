import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import JsonLd from "@/components/json-ld";
import {
	ActionArrow,
	ActionLink,
	ArrowLink,
} from "@/components/marketing/action";
import { CaseStudyCard } from "@/components/marketing/case-study-card";
import { FaqList } from "@/components/marketing/faq-list";
import { FilmStillsNote } from "@/components/marketing/film-credits";
import ProjectScene, {
	ProjectSceneDescription,
} from "@/components/marketing/home/scenes/project-scene";
import {
	hasProjectScene,
	projectSceneControls,
} from "@/components/marketing/home/scenes/project-scene-slugs";
import ReportDownloadForm from "@/components/marketing/report-download-form";
import { ScenePlayer } from "@/components/marketing/scene-player";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper, {
	ConstructedGrid,
	GridContainer,
} from "@/components/marketing/section-wrapper";
import {
	ImportComparison,
	servicePicture,
} from "@/components/marketing/service-illustrations";
import StaggerChildren from "@/components/marketing/stagger-children";
import { H1, H2, H3, inlineLinkClassName } from "@/components/ui/typography";
import { getBlogPostBySlug } from "@/data/blog";
import {
	type CaseStudy,
	getCaseStudies,
	getCaseStudyBySlug,
} from "@/data/case-studies";
import { getDeckBySlug } from "@/data/decks";
import {
	getOfferingBySlug,
	getOfferingProof,
	getRelatedOfferings,
	type Offering,
	offeringArticles,
	offerings,
} from "@/data/offerings";
import { Link } from "@/i18n/navigation";
import { pinLocale } from "@/i18n/static-locale";
import {
	offeringDetail,
	offeringMeta,
	offeringTagline,
	offeringTitle,
} from "@/lib/offering-content";
import {
	areaServed,
	generateAlternates,
	localizedUrl,
	shareImage,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
	return offerings.map((offering) => ({ slug: offering.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
	await pinLocale(params);
	const { slug } = await params;
	const offering = getOfferingBySlug(slug);
	if (!offering) {
		return {};
	}

	const [ts, tc, locale] = await Promise.all([
		getTranslations("services"),
		getTranslations("customSystems"),
		getLocale(),
	]);

	const { description, title } = offeringMeta(offering, ts, tc);
	const path = `/services/${slug}`;

	return {
		title,
		description,
		alternates: generateAlternates(path, locale),
		openGraph: {
			title: `${title} | webvise`,
			description,
			siteName: "webvise",
			url: localizedUrl(path, locale),
			images: [shareImage(title)],
		},
		twitter: {
			card: "summary_large_image",
			title: `${title} | webvise`,
			description,
		},
	};
}

/** The slug of the proof's live scene, when the card shows one; the scene
 * then describes the card's link. */
function liveSceneSlug(
	caseStudy: ReturnType<typeof getCaseStudyBySlug>,
	still: boolean | undefined
) {
	return caseStudy && hasProjectScene(caseStudy.slug) && !still
		? caseStudy.slug
		: undefined;
}

export default async function ServicePage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	await pinLocale(params);
	const { slug } = await params;
	const offering = getOfferingBySlug(slug);

	if (!offering) {
		notFound();
	}

	return <ServiceOfferingPage offering={offering} />;
}

/** The two proof screens with their alt texts: the service's own screens,
 * or the case study's first two pictures with the case study's alts. */
function proofScreens(
	shots: (string | number)[] | undefined,
	caseStudy?: CaseStudy
) {
	const generic = caseStudy ? `${caseStudy.client}: ${caseStudy.title}` : "";
	return (shots ?? [0, 1]).flatMap((shot) => {
		if (typeof shot === "string") {
			return [{ alt: generic, src: shot }];
		}
		const src = caseStudy?.images?.[shot];
		return src ? [{ alt: caseStudy?.imageAlts?.[shot] ?? generic, src }] : [];
	});
}

function ProjectScreens({
	offering,
	proofCaseStudy,
	t,
	label,
}: {
	offering: Offering;
	proofCaseStudy: CaseStudy;
	t: (key: string) => string;
	label: string;
}) {
	const proof = getOfferingProof(offering);
	const slug = offering.slug;
	const proofShots = proofScreens(proof?.shots, proofCaseStudy);
	if (!proofShots.length) {
		return null;
	}
	return (
		<>
			<Link
				className="group/arrow mt-12 block outline-none md:mt-16"
				href={{
					pathname: "/case-studies/[slug]",
					params: { slug: proofCaseStudy.slug },
				}}
			>
				<div className="grid gap-5 md:grid-cols-2">
					{slug === "ai-automation" && <ImportComparison t={t} />}
					{slug === "ai-consulting" && (
						<div className="aspect-[16/10] overflow-hidden rounded-[20px]">
							{servicePicture("ai-automation", t)}
						</div>
					)}
					{slug === "ai-chatbots" && (
						<span className="grid aspect-[16/10] place-content-center gap-[5%] rounded-[20px] bg-[#193146] text-white [container-type:inline-size]">
							<span className="text-[4.3cqw]">{t("visual.chatTopics")}</span>
							<span className="w-fit rounded-[2cqw] rounded-br-none bg-white px-[3cqw] py-[2cqw] text-[#193146] text-[3.7cqw]">
								{t("visual.turnkey")}
							</span>
							<span className="w-fit rounded-[2cqw] rounded-br-none bg-white px-[3cqw] py-[2cqw] text-[#193146] text-[3.7cqw]">
								{t("visual.training")}
							</span>
						</span>
					)}
					{proofShots.map((shot) => (
						<span
							className="block rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
							key={shot.src}
						>
							<span
								className="relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-foreground/[0.04]"
								style={{ aspectRatio: proof?.shotAspect }}
							>
								<Image
									alt={shot.alt}
									className="object-cover object-left-top"
									fill
									sizes="(min-width: 768px) 50vw, 100vw"
									src={shot.src}
								/>
							</span>
						</span>
					))}
				</div>
				<span className="mt-4 inline-flex items-center gap-1.5 text-base text-foreground group-focus-visible/arrow:underline group-focus-visible/arrow:underline-offset-4">
					{proofCaseStudy.client}
					<span className="text-muted-foreground">{label}</span>
					<ActionArrow />
				</span>
			</Link>
			<FilmStillsNote className="mt-3" slug={proofCaseStudy.slug} />
		</>
	);
}

function ServicePreview({
	offering,
	proofCaseStudy,
	t,
}: {
	offering: Offering;
	proofCaseStudy?: CaseStudy;
	t: (key: string) => string;
}) {
	const picture = servicePicture(offering.slug, t);
	const proof = getOfferingProof(offering);
	if (!(proof && proofCaseStudy)) {
		return (
			picture && (
				<div className="relative aspect-[16/10] overflow-hidden rounded-[20px] lg:col-span-6">
					{picture}
				</div>
			)
		);
	}
	const proofScene = liveSceneSlug(
		proofCaseStudy,
		proof.still || Boolean(picture)
	);
	return (
		<ScenePlayer
			className="lg:col-span-6"
			controls={
				Boolean(proofScene) && projectSceneControls(proofCaseStudy.slug, true)
			}
		>
			<Link
				aria-describedby={proofScene && `proof-scene-${proofScene}`}
				className="group/arrow block outline-none"
				href={{
					pathname: "/case-studies/[slug]",
					params: { slug: proofCaseStudy.slug },
				}}
			>
				<div className="rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] ring-ring/70 ring-offset-4 ring-offset-background group-focus-visible/arrow:ring-2 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
					<div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-foreground/[0.04]">
						{picture ??
							(proofScene ? (
								<ProjectScene
									inLink
									opening={
										proofCaseStudy.cardImage ??
										proofCaseStudy.coverImage ??
										proof.image ??
										""
									}
									priority
									sizes="(min-width: 1024px) 620px, 100vw"
									slug={proofScene}
								/>
							) : (
								<Image
									alt={`${proofCaseStudy.client}: ${proofCaseStudy.title}`}
									className={cn(
										"object-cover object-left-top",
										proof.imageClassName
									)}
									fill
									priority
									quality={90}
									sizes="(min-width: 1024px) 620px, 100vw"
									src={proof.image ?? proofCaseStudy.coverImage ?? ""}
								/>
							))}
					</div>
				</div>
				<div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-2 text-base">
					<span className="text-foreground">{proofCaseStudy.client}</span>{" "}
					<span className="inline-flex items-center gap-1.5 font-medium text-foreground">
						{t("proofCta")}
						<ActionArrow />
					</span>
				</div>
			</Link>
			<ProjectSceneDescription
				id={`proof-scene-${proofScene}`}
				slug={proofScene}
			/>
		</ScenePlayer>
	);
}

async function ServiceOfferingPage({ offering }: { offering: Offering }) {
	const slug = offering.slug;
	const [t, tc, td, tg, th, tschema, locale] = await Promise.all([
		getTranslations("services"),
		getTranslations("customSystems"),
		getTranslations("serviceDetail"),
		getTranslations("deckGate"),
		getTranslations("home"),
		getTranslations("schema"),
		getLocale(),
	]);
	const deck = getDeckBySlug(slug);
	const guide = offeringArticles[slug];
	const article = guide && getBlogPostBySlug(guide, locale);
	const proof = getOfferingProof(offering);
	const proofCaseStudy =
		proof && getCaseStudyBySlug(proof.caseStudySlug, locale);
	const detail = offeringDetail(offering, t, tc);

	const serviceUrl = localizedUrl(`/services/${slug}`, locale);
	const faqEntries =
		detail.faqItems.length > 0
			? [
					{
						"@type": "FAQPage" as const,
						"@id": `${serviceUrl}#faq`,
						mainEntity: detail.faqItems.map((item) => ({
							"@type": "Question" as const,
							name: item.question,
							acceptedAnswer: {
								"@type": "Answer" as const,
								text: item.answer,
							},
						})),
					},
				]
			: [];

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Service",
				"@id": `${serviceUrl}#service`,
				name: detail.schemaTitle,
				description: detail.schemaDescription,
				provider: {
					"@id": "https://www.webvise.io/#organization",
				},
				areaServed: areaServed(locale),
				serviceType: detail.schemaTitle,
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${serviceUrl}#breadcrumb`,
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: tschema("home"),
						item: localizedUrl("/", locale),
					},
					{
						"@type": "ListItem",
						position: 2,
						name: tschema("services"),
						item: localizedUrl("/services", locale),
					},
					{
						"@type": "ListItem",
						position: 3,
						name: detail.schemaTitle,
						item: serviceUrl,
					},
				],
			},
			...faqEntries,
		],
	};

	return (
		<>
			<JsonLd data={jsonLd} />

			<section className="relative pt-12 pb-16 md:pt-20 md:pb-24">
				<ConstructedGrid variant="page" />
				<GridContainer>
					{/* CSS-only entrance: the first screen never waits for script */}
					<div className="stagger-visible grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:items-center">
						<div className="lg:col-span-6">
							<H1>{detail.title}</H1>
							<p className="mt-6 max-w-[54ch] text-foreground text-lg leading-[1.6]">
								{detail.description}
							</p>
							<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
								<ActionLink arrow href="/book" location="service_detail">
									{th("hero.assessment")}
								</ActionLink>
								{deck && (
									<a
										className={cn(
											inlineLinkClassName,
											"inline-flex min-h-11 items-center text-base"
										)}
										href="#service-deck"
									>
										{tg("sectionTitle")}
									</a>
								)}
							</div>
							{detail.timeline && (
								<p className="mt-4 text-muted-foreground text-sm">
									{td("timelineLabel")} · {detail.timeline}
								</p>
							)}
						</div>

						<ServicePreview
							offering={offering}
							proofCaseStudy={proofCaseStudy}
							t={td}
						/>
					</div>
				</GridContainer>
			</section>

			<SectionWrapper id="why" surface="alternate">
				{detail.painPoints.length > 0 && (
					<>
						<H2>{td("fitTitle")}</H2>
						<StaggerChildren className="mt-10 grid gap-x-10 gap-y-10 md:mt-14 md:grid-cols-3 lg:gap-x-14">
							{detail.painPoints.map((item) => (
								<div key={item.heading}>
									<H3>{item.heading}</H3>
									<p className="mt-2.5 text-base text-foreground/75 leading-[1.6]">
										{item.description}
									</p>
								</div>
							))}
						</StaggerChildren>
					</>
				)}
				{detail.outcomeItems.length > 0 && (
					<div className="mt-16 grid gap-x-6 gap-y-10 first:mt-0 md:mt-24 lg:grid-cols-12">
						<H2 className="lg:col-span-4">{td("changeTitle")}</H2>
						<StaggerChildren className="lg:col-span-7 lg:col-start-6">
							<ol className="border-foreground/[0.08] border-t">
								{detail.outcomeItems.map((item, index) => (
									<li
										className="flex gap-5 border-foreground/[0.08] border-b py-4 text-foreground text-lg leading-[1.6]"
										key={item}
									>
										<span
											aria-hidden="true"
											className="w-6 shrink-0 text-muted-foreground text-sm tabular-nums leading-[1.95]"
										>
											{String(index + 1).padStart(2, "0")}
										</span>
										{item}
									</li>
								))}
							</ol>
						</StaggerChildren>
					</div>
				)}
			</SectionWrapper>

			<SectionWrapper id="approach">
				<StaggerChildren className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
					<div className="lg:col-span-5">
						<H2>{td("approachTitle")}</H2>
						<p className="mt-5 text-foreground text-lg leading-[1.6]">
							{detail.approach}
						</p>
					</div>
					<div className="lg:col-span-5 lg:col-start-7">
						<H2>{td("outcomeTitle")}</H2>
						<p className="mt-5 text-foreground text-lg leading-[1.6]">
							{detail.outcome}
						</p>
					</div>
				</StaggerChildren>
				{proofCaseStudy && (
					<ProjectScreens
						label={th("stage.link")}
						offering={offering}
						proofCaseStudy={proofCaseStudy}
						t={td}
					/>
				)}
			</SectionWrapper>

			<SectionWrapper id="features" surface="alternate">
				<div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:gap-x-16">
					{[
						{
							id: "capabilities",
							title: td("featuresTitle"),
							items: detail.featureItems,
						},
						{
							id: "deliverables",
							title: td("includedTitle"),
							items: detail.deliverableItems,
						},
					].map(({ id, title, items }) => (
						<div id={id} key={id}>
							<H2>{title}</H2>
							<ul className="mt-6 border-foreground/[0.08] border-t">
								{items.map((item) => (
									<li
										className="border-foreground/[0.08] border-b py-3.5 text-base text-foreground leading-[1.55]"
										key={item}
									>
										{item}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</SectionWrapper>

			{deck && (
				<SectionWrapper id="service-deck">
					<div className="grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-center">
						<div className="lg:col-span-5">
							<H2>{tg("sectionTitle")}</H2>
							<p className="mt-5 max-w-[48ch] text-foreground text-lg leading-[1.6]">
								{tg("description")}
							</p>
						</div>
						<ReportDownloadForm
							buttonLabel={tg("formButton")}
							className="my-0 lg:col-span-6 lg:col-start-7"
							description={tg("formDescription")}
							reportId={deck.reportId}
							title={tg("formTitle")}
						/>
					</div>
				</SectionWrapper>
			)}

			{detail.faqItems.length > 0 && (
				<SectionWrapper id="faq" surface={deck ? "alternate" : "default"}>
					<div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
						<div className="lg:col-span-4">
							<div className="lg:sticky lg:top-28">
								<H2>{td("faqTitle")}</H2>
								{article ? (
									<div className="mt-8 max-w-sm">
										<p className="mb-2 text-muted-foreground text-sm">
											{td("readMore")}
										</p>
										<ArrowLink
											className="leading-relaxed"
											href={{
												pathname: "/blog/[slug]",
												params: { slug: article.slug },
											}}
										>
											{article.title}
										</ArrowLink>
									</div>
								) : (
									<ArrowLink className="mt-6" href="/tools/project-scope">
										{td("planLink")}
									</ArrowLink>
								)}
							</div>
						</div>
						<StaggerChildren className="lg:col-span-7 lg:col-start-6">
							<FaqList items={detail.faqItems} />
						</StaggerChildren>
					</div>
				</SectionWrapper>
			)}
			<RelatedSections shownProject={proofCaseStudy?.slug} slug={slug} />
		</>
	);
}

// Show the part of the project the visitor is reading about.
function relatedScreen(service: string, project: CaseStudy) {
	if (service === "landing-pages") {
		return (
			project.images?.find((src) => src.includes("/site-hero.")) ??
			project.coverImage
		);
	}
	if (service === "internal-tools-dashboards") {
		return project.images?.find((src) => src.includes("/admin-"));
	}
	return;
}

async function RelatedSections({
	slug,
	shownProject,
}: {
	slug: string;
	shownProject?: string;
}) {
	const [t, tc, td, projects, nav, locale] = await Promise.all([
		getTranslations("services"),
		getTranslations("customSystems"),
		getTranslations("serviceDetail"),
		getTranslations("caseStudies"),
		getTranslations("nav"),
		getLocale(),
	]);
	const relatedOfferings = getRelatedOfferings(slug);
	const relatedWork = getCaseStudies(locale).filter(
		(project) =>
			project.slug !== shownProject && project.services.includes(slug)
	);

	return (
		<>
			{relatedWork.length > 0 && (
				<SectionWrapper id="related-work">
					<SectionHeading
						action={
							<ArrowLink href="/case-studies">{projects("viewAll")}</ArrowLink>
						}
						title={td("relatedWorkTitle")}
					/>
					<StaggerChildren
						className={cn(
							"mt-10 grid gap-5 md:mt-14 md:grid-cols-2",
							relatedWork.length >= 3 &&
								relatedWork.length !== 4 &&
								"lg:grid-cols-3"
						)}
					>
						{relatedWork.map((caseStudy) => (
							<CaseStudyCard
								caseStudy={caseStudy}
								key={caseStudy.slug}
								still={relatedScreen(slug, caseStudy)}
							/>
						))}
					</StaggerChildren>
				</SectionWrapper>
			)}

			{relatedOfferings.length > 0 && (
				<SectionWrapper
					id="related-offerings"
					surface={relatedWork.length ? "alternate" : "default"}
				>
					<SectionHeading
						action={<ArrowLink href="/services">{nav("menuAll")}</ArrowLink>}
						title={td("relatedOfferingsTitle")}
					/>
					<ul className="mt-8 md:mt-12">
						{relatedOfferings.map((related) => (
							<li key={related.slug}>
								<Link
									className="group/arrow -mx-4 grid gap-x-6 gap-y-1 rounded-[10px] px-4 py-5 outline-none transition-colors duration-150 hover:bg-card focus-visible:bg-card md:grid-cols-12 md:items-baseline md:py-6"
									href={{
										pathname: "/services/[slug]",
										params: { slug: related.slug },
									}}
								>
									<h3 className="font-display text-foreground text-lg leading-snug md:col-span-4">
										{offeringTitle(related, t, tc)}
									</h3>
									<span className="text-base text-foreground/75 leading-[1.6] md:col-span-7">
										{offeringTagline(related, t, tc)}
									</span>
									<span className="hidden text-foreground md:col-span-1 md:flex md:justify-end">
										<ActionArrow />
									</span>
								</Link>
							</li>
						))}
					</ul>
					{!relatedWork.length && (
						<ArrowLink className="mt-8" href="/case-studies">
							{projects("viewAll")}
						</ArrowLink>
					)}
				</SectionWrapper>
			)}
		</>
	);
}
