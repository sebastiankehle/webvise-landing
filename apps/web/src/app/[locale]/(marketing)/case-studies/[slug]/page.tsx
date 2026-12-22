import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import JsonLd from "@/components/json-ld";
import { ArrowLink } from "@/components/marketing/action";
import { measuredFigures } from "@/components/marketing/case-study-card";
import CaseStudyFeatures from "@/components/marketing/case-study-features";
import CaseStudyGallery from "@/components/marketing/case-study-gallery";
import { CaseStudyViewer } from "@/components/marketing/case-study-image-action";
import CaseStudyOpening from "@/components/marketing/case-study-opening";
import CaseStudyScenes from "@/components/marketing/case-study-scenes";
import {
	FilmCredits,
	FilmCreditsCaption,
} from "@/components/marketing/film-credits";
import CraftStage from "@/components/marketing/home/craft-stage";
import { damperParts } from "@/components/marketing/home/damper-parts";
import { hasProjectScene } from "@/components/marketing/home/scenes/project-scene-slugs";
import HouseStage from "@/components/marketing/house-stage";
import { ColourBand } from "@/components/marketing/opening";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper, {
	GridContainer,
} from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { TechPillGroup } from "@/components/marketing/tech-pill-group";
import WorkWall from "@/components/marketing/work-wall";
import { projectWorld } from "@/components/marketing/worlds";
import { H1, H2, H3 } from "@/components/ui/typography";
import {
	type CaseStudy,
	getCaseStudies,
	getCaseStudyBySlug,
	getRelatedCaseStudies,
} from "@/data/case-studies";
import {
	getOfferingBySlug,
	getOfferingTranslationKey,
	type Offering,
} from "@/data/offerings";
import { Link } from "@/i18n/navigation";
import { pinLocale } from "@/i18n/static-locale";
import {
	generateAlternates,
	localizedUrl,
	SITE_URL,
	tabTitle,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

const factLinkClassName =
	"underline decoration-foreground/25 underline-offset-4 outline-none transition-colors duration-150 hover:decoration-foreground focus-visible:decoration-foreground";

/** Signature scenes that need the full width; the rest stand beside their
 * lines. */
const wideSignatures = new Set(["screencurve", "vellkeep"]);

/** Projects still being built. They name their status instead of a delivery
 * time and lead with what the platform covers. */
const inProgress = new Set(["young-leaders"]);

export function generateStaticParams() {
	return getCaseStudies("en").map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
	await pinLocale(params);
	const { slug } = await params;
	const locale = await getLocale();
	const cs = getCaseStudyBySlug(slug, locale);
	if (!cs) {
		return {};
	}

	const path = `/case-studies/${slug}`;
	// A purpose-made share card (2400 × 1260) where the project has one
	const share = cs.shareImage
		? {
				url: cs.shareImage,
				width: 2400,
				height: 1260,
				alt: cs.shareImageAlt ?? `${cs.client} - ${cs.title}`,
			}
		: cs.coverImage && {
				url: cs.coverImage,
				width: 1512,
				height: 766,
				alt: `${cs.client} - ${cs.title}`,
			};

	return {
		title: tabTitle(cs.title),
		description: cs.excerpt,
		alternates: generateAlternates(path, locale),
		openGraph: {
			title: cs.title,
			description: cs.excerpt,
			type: "article",
			siteName: "webvise",
			url: localizedUrl(path, locale),
			...(share && { images: [share] }),
		},
		twitter: {
			card: "summary_large_image",
			title: cs.title,
			description: cs.excerpt,
			...(share && { images: [share] }),
		},
	};
}

/** The project's figures, at most four in a row. */
function Figures({ figures }: { figures: { label: string; value: string }[] }) {
	if (figures.length === 0) {
		return null;
	}
	return (
		<dl
			className={cn(
				"mb-14 grid grid-cols-2 gap-x-6 gap-y-7 md:mb-20",
				figures.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
			)}
		>
			{figures.slice(0, 4).map((metric) => (
				<div
					className="flex flex-col-reverse justify-end border-foreground/15 border-t pt-5"
					key={metric.label}
				>
					<dt className="mt-3 text-muted-foreground text-sm leading-5">
						{metric.label}
					</dt>
					<dd className="font-display text-4xl text-foreground leading-none tracking-[-0.03em] md:text-5xl">
						{metric.value}
					</dd>
				</div>
			))}
		</dl>
	);
}

/** The services a project used, beside its technologies where those are a list
 * of names. */
function Build({
	offerings,
	servicesLabel,
	stack,
	stackLabel,
}: {
	offerings: { slug: string; title: string }[];
	servicesLabel: string;
	stack: CaseStudy["techStack"];
	stackLabel: string;
}) {
	const names = Array.isArray(stack) ? stack : [];
	return (
		<div
			className={cn(
				"mt-14 grid gap-x-6 gap-y-8 border-foreground/[0.08] border-t pt-8 md:mt-20",
				names.length > 0 && "md:grid-cols-2"
			)}
			id="case-study-build"
		>
			{offerings.length > 0 && (
				<div>
					<H3>{servicesLabel}</H3>
					<ul
						className={cn(
							"mt-3 flex flex-wrap gap-x-6 gap-y-1.5",
							names.length > 0 && "max-w-[54ch]"
						)}
					>
						{offerings.map((offering) => (
							<li key={offering.slug}>
								<Link
									className={`text-base text-foreground ${factLinkClassName}`}
									href={{
										pathname: "/services/[slug]",
										params: { slug: offering.slug },
									}}
								>
									{offering.title}
								</Link>
							</li>
						))}
					</ul>
				</div>
			)}
			{names.length > 0 && (
				<div>
					<H3>{stackLabel}</H3>
					<div className="mt-4">
						<TechPillGroup items={names} />
					</div>
				</div>
			)}
		</div>
	);
}

/** What each part of the system runs on, where a list of names says too
 * little. */
function StackDetails({
	stack,
	title,
}: {
	stack: Record<string, string>;
	title: string;
}) {
	return (
		<SectionWrapper id="stack" surface="alternate">
			<H2>{title}</H2>
			<dl className="mt-8 grid gap-x-6 gap-y-9 md:mt-10 md:grid-cols-2">
				{Object.entries(stack).map(([label, detail]) => (
					<div className="border-foreground/15 border-t pt-5" key={label}>
						<dt className="font-medium text-foreground text-lg">{label}</dt>
						<dd className="mt-2 max-w-[60ch] text-base text-foreground/85 leading-[1.6]">
							{detail}
						</dd>
					</div>
				))}
			</dl>
		</SectionWrapper>
	);
}

/** What the client says and what was built, where the project has either. */
function Results({
	caseStudy: { results = [], testimonial },
	title,
}: {
	caseStudy: CaseStudy;
	title: string;
}) {
	if (!(results.length > 0 || testimonial)) {
		return null;
	}
	return (
		<SectionWrapper id="results" surface="alternate">
			<StaggerChildren className="grid gap-y-14 md:gap-y-20">
				{testimonial && (
					<figure className="max-w-[860px]">
						<blockquote className="text-balance font-display text-foreground text-xl leading-[1.4] tracking-[-0.015em] md:text-[1.75rem] md:leading-[1.35]">
							{testimonial.quote}
						</blockquote>
						<div className="mt-8">
							<QuoteAuthor
								author={testimonial.author}
								detail={testimonial.role}
							/>
						</div>
					</figure>
				)}
				{results.length > 0 && (
					<div className="grid gap-x-5 gap-y-8 lg:grid-cols-3">
						<H2>{title}</H2>
						<ul className="grid content-start gap-x-5 border-foreground/[0.08] border-t md:grid-cols-2 lg:col-span-2">
							{results.map((item) => (
								<li
									className="border-foreground/[0.08] border-b py-4 text-base text-foreground leading-[1.6]"
									key={item}
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				)}
			</StaggerChildren>
		</SectionWrapper>
	);
}

export default async function CaseStudyPage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	await pinLocale(params);
	const { slug } = await params;
	const locale = await getLocale();
	const cs = getCaseStudyBySlug(slug, locale);

	if (!cs) {
		notFound();
	}

	const [t, ts, tc, th, tschema, parts] = await Promise.all([
		getTranslations("caseStudies"),
		getTranslations("services"),
		getTranslations("customSystems"),
		getTranslations("home"),
		getTranslations("schema"),
		damperParts(),
	]);
	const csUrl = localizedUrl(`/case-studies/${slug}`, locale);
	const relatedCaseStudies = getRelatedCaseStudies(slug, locale, 3);
	const offeringLinks = cs.services
		.map((serviceSlug) => getOfferingBySlug(serviceSlug))
		.filter((offering): offering is Offering => Boolean(offering))
		.map((offering) => {
			const key = getOfferingTranslationKey(offering);
			return {
				slug: offering.slug,
				title:
					offering.kind === "service"
						? ts(`${key}.title`)
						: tc(`items.${key}.title`),
			};
		});
	const building = inProgress.has(cs.slug);
	const statusLabel = locale === "de" ? "Projektstand" : "Project status";
	const facts = [
		{ label: t("industry"), value: cs.industry },
		{ label: t("location"), value: cs.location },
		{
			label: building ? statusLabel : t("deliveryTime"),
			value: cs.deliveryTime,
		},
	].filter((fact): fact is { label: string; value: string } =>
		Boolean(fact.value)
	);

	const world = projectWorld(cs.slug, cs.images);
	const scenes = {
		alt: `${cs.client}: ${cs.title}`,
		imageAlts: cs.imageAlts,
		images: cs.images,
		metrics: cs.metrics,
		results: cs.results,
	};
	const intro = (
		<>
			<H1 className="text-current [overflow-wrap:anywhere]">{cs.client}</H1>
			<p className="mt-5 text-lg leading-[1.6] md:mt-6">{cs.excerpt}</p>
			<dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 md:mt-10 min-[360px]:grid-cols-2">
				{facts.map((fact) => (
					<div key={fact.label}>
						<dt className="text-sm opacity-75">{fact.label}</dt>
						<dd className="mt-1 hyphens-auto text-base [overflow-wrap:anywhere]">
							{fact.value}
						</dd>
					</div>
				))}
				{cs.liveUrl && (
					<div>
						<dt className="text-sm opacity-75">{t("liveProject")}</dt>
						<dd className="mt-1 break-words text-base">
							<a
								aria-label={cs.liveUrlLabel}
								className="underline decoration-current/40 underline-offset-4 outline-none transition-colors duration-150 hover:decoration-current focus-visible:decoration-current"
								href={cs.liveUrl}
								rel="noopener noreferrer"
								target="_blank"
							>
								{new URL(cs.liveUrl).hostname.replace("www.", "")}
							</a>
						</dd>
					</div>
				)}
			</dl>
		</>
	);

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "BreadcrumbList",
				"@id": `${csUrl}#breadcrumb`,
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
						name: t("title"),
						item: localizedUrl("/case-studies", locale),
					},
					{
						"@type": "ListItem",
						position: 3,
						name: cs.title,
						item: csUrl,
					},
				],
			},
			{
				"@type": "Article",
				"@id": `${csUrl}#article`,
				headline: cs.title,
				description: cs.excerpt,
				datePublished: cs.date,
				author: {
					"@type": "Organization",
					name: "webvise",
					url: "https://www.webvise.io",
				},
				publisher: {
					"@type": "Organization",
					name: "webvise",
					url: "https://www.webvise.io",
				},
				mainEntityOfPage: csUrl,
				...(cs.coverImage && { image: `${SITE_URL}${cs.coverImage}` }),
			},
			...(cs.testimonial
				? [
						{
							"@type": "Review",
							"@id": `${csUrl}#review`,
							reviewBody: cs.testimonial.quote,
							author: {
								"@type": "Person",
								name: cs.testimonial.author,
							},
							itemReviewed: {
								"@type": "Organization",
								name: "webvise",
							},
						},
					]
				: []),
		],
	};

	return (
		<CaseStudyViewer key={cs.slug}>
			<JsonLd data={jsonLd} />

			{cs.slug === "kernspan" ? (
				<CraftStage
					first
					id="opening"
					parts={parts}
					path={th("bento.damper.path")}
					steps={["0", "1", "2"].map((key) => ({
						text: th(`bento.damper.steps.${key}.text`),
						title: th(`bento.damper.steps.${key}.title`),
					}))}
				>
					{intro}
				</CraftStage>
			) : (
				<CaseStudyOpening caseStudy={cs}>
					{intro}
					<FilmCreditsCaption slug={cs.slug} />
				</CaseStudyOpening>
			)}

			{cs.slug === "maerkische-projekt-bau" && (
				<ColourBand
					// Clipped, not hidden: a focused handle must not scroll the band
					className="overflow-clip py-14 md:py-20"
					id="house"
					world={{ ground: "#f3f6f9" }}
				>
					<GridContainer className="z-10">
						<StaggerChildren className="mb-10 grid gap-5 md:mb-12 md:grid-cols-2">
							<H2>{t("house.title")}</H2>
							<p className="text-pretty text-foreground/85 text-lg leading-[1.6]">
								{t("house.body")}
							</p>
						</StaggerChildren>
						<HouseStage />
					</GridContainer>
				</ColourBand>
			)}

			<SectionWrapper id="challenge-solution">
				<Figures
					figures={building ? (cs.metrics ?? []) : measuredFigures(cs)}
				/>
				<StaggerChildren className="grid gap-x-6 gap-y-12 md:grid-cols-2">
					{[
						{ body: cs.challenge, title: t("challenge") },
						{ body: cs.solution, title: t("solution") },
					].map(({ body, title }) => (
						<div key={title}>
							<H2>{title}</H2>
							{body.split("\n\n").map((paragraph) => (
								<p
									className="mt-5 max-w-[54ch] text-foreground/85 text-lg leading-[1.6]"
									key={paragraph}
								>
									{paragraph}
								</p>
							))}
						</div>
					))}
				</StaggerChildren>
				<Build
					offerings={offeringLinks}
					servicesLabel={t("servicesLabel")}
					stack={cs.techStack}
					stackLabel={t("techStackLabel")}
				/>
			</SectionWrapper>

			{cs.signature && (
				<ColourBand className="py-14 md:py-24" id="signature" world={world}>
					<GridContainer>
						<div
							className={cn(
								"grid gap-x-5 gap-y-10",
								!wideSignatures.has(cs.slug) && "lg:grid-cols-2 lg:items-center"
							)}
						>
							<StaggerChildren
								className={cn(
									"grid gap-5",
									wideSignatures.has(cs.slug) && "lg:grid-cols-2"
								)}
							>
								<H2>{cs.signature.title}</H2>
								<p className="max-w-[56ch] text-foreground/85 text-lg leading-[1.6]">
									{cs.signature.body}
								</p>
							</StaggerChildren>
							{hasProjectScene(cs.slug) && (
								<CaseStudyScenes {...scenes} signature slug={cs.slug} />
							)}
						</div>
					</GridContainer>
				</ColourBand>
			)}

			<SectionWrapper id="views">
				<h2 className="sr-only">{t("detailsTitle")}</h2>
				<div className="grid grid-cols-1 gap-y-8">
					{hasProjectScene(cs.slug) && (
						<CaseStudyScenes {...scenes} slug={cs.slug} />
					)}
					<CaseStudyGallery
						alt={cs.client}
						alts={cs.imageAlts}
						images={cs.images}
						labels={cs.imageLabels}
						show={world.gallery}
					/>
				</div>
				<FilmCredits slug={cs.slug} />
			</SectionWrapper>

			{cs.features && (
				<SectionWrapper id="features">
					<CaseStudyFeatures german={locale === "de"} groups={cs.features} />
				</SectionWrapper>
			)}

			{!Array.isArray(cs.techStack) && (
				<StackDetails stack={cs.techStack} title={t("techStackLabel")} />
			)}

			<Results caseStudy={cs} title={t("built")} />

			{relatedCaseStudies.length > 0 && (
				<SectionWrapper id="related-case-studies">
					<SectionHeading
						action={<ArrowLink href="/case-studies">{t("viewAll")}</ArrowLink>}
						title={t("relatedTitle")}
					/>
					<div className="mt-10 md:mt-14">
						<WorkWall bento projects={relatedCaseStudies} />
					</div>
				</SectionWrapper>
			)}
		</CaseStudyViewer>
	);
}
