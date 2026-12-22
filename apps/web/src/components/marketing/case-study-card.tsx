import { ArrowRight } from "lucide-react";
import Image from "next/image";

import ProjectScene, {
	ProjectSceneDescription,
} from "@/components/marketing/home/scenes/project-scene";
import {
	hasProjectScene,
	projectSceneControls,
} from "@/components/marketing/home/scenes/project-scene-slugs";
import PageShot from "@/components/marketing/page-shot";
import { ScenePlayer } from "@/components/marketing/scene-player";
import { Caption, H3, Muted } from "@/components/ui/typography";
import type { CaseStudy } from "@/data/case-studies";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** Cards two to a row, for `sizes`. */
export const HALF_ROW_SIZES =
	"(min-width: 1322px) 626px, (min-width: 768px) calc(50vw - 35px), calc(100vw - 50px)";

const CARD_SIZES =
	"(min-width: 1322px) 412px, (min-width: 1024px) calc(33.34vw - 30px), (min-width: 768px) calc(50vw - 35px), calc(100vw - 50px)";

/** The first card of the overview runs over the whole row, text beside it. */
export const LEAD_SIZES =
	"(min-width: 1322px) 842px, (min-width: 1024px) calc(66.67vw - 40px), (min-width: 768px) calc(50vw - 35px), calc(100vw - 50px)";

type CardCaseStudy = Pick<
	CaseStudy,
	| "cardImage"
	| "client"
	| "coverImage"
	| "excerpt"
	| "industry"
	| "metrics"
	| "slug"
	| "title"
>;

/** Website projects whose card shows the site's real first screen. The other
 * projects run their live scene, so a row mixes photographs and interfaces. */
const SCREEN_FIRST = new Set(["morrow", "von-platen-coaching"]);

export function screenFirst(
	caseStudy: Pick<CardCaseStudy, "coverImage" | "slug">
) {
	return SCREEN_FIRST.has(caseStudy.slug) && Boolean(caseStudy.coverImage);
}

/** Projects that lead with figures: each has at least one measured result (a
 * score, a load time, hours saved) beside facts about what was delivered.
 * The other projects only count parts of a build ("3 boards designed"),
 * which says nothing as a headline number, so their figures are not shown. */
const MEASURED_FIGURES = new Set([
	"finanzierungszertifikat",
	"maerkische-projekt-bau",
	"old-world-labs",
	"rautenberg-pitch-engine",
]);

export function measuredFigures(
	caseStudy: Pick<CardCaseStudy, "metrics" | "slug">
) {
	return MEASURED_FIGURES.has(caseStudy.slug) ? (caseStudy.metrics ?? []) : [];
}

/** A project as picture, industry, title and excerpt. */
export function CaseStudyCard({
	caseStudy,
	className,
	priority = false,
	sizes = CARD_SIZES,
	still,
}: {
	caseStudy: CardCaseStudy;
	className?: string;
	priority?: boolean;
	sizes?: string;
	still?: string;
}) {
	const screen = Boolean(still) || screenFirst(caseStudy);
	const image = screen
		? (still ?? caseStudy.coverImage ?? caseStudy.cardImage)
		: (caseStudy.cardImage ?? caseStudy.coverImage);
	// A live scene describes the link instead of opening its name
	const sceneSlug =
		image && hasProjectScene(caseStudy.slug) && !screen
			? caseStudy.slug
			: undefined;
	const described = sceneSlug && `card-scene-${sceneSlug}`;
	return (
		// The scene's buttons sit beside the link, over the picture's corner
		<ScenePlayer
			className={cn("flex", className)}
			controls={
				Boolean(image) && !screen && projectSceneControls(caseStudy.slug)
			}
		>
			<Link
				aria-describedby={described}
				className="surface-card group flex flex-1 flex-col justify-between overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
				href={{
					pathname: "/case-studies/[slug]",
					params: { slug: caseStudy.slug },
				}}
			>
				{image && (
					<div className="media-frame relative aspect-[16/10] w-full bg-foreground/[0.04]">
						{sceneSlug && (
							<ProjectScene
								inLink
								opening={image}
								priority={priority}
								sizes={sizes}
								slug={sceneSlug}
							/>
						)}
						{!sceneSlug &&
							// Artwork fills the frame, a page stands in it as a window
							(image === caseStudy.cardImage ? (
								<Image
									alt={`${caseStudy.client} - ${caseStudy.title}`}
									className="object-cover"
									fill
									preload={priority}
									sizes={sizes}
									src={image}
								/>
							) : (
								<PageShot
									alt={`${caseStudy.client} - ${caseStudy.title}`}
									preload={priority}
									sizes={sizes}
									src={image}
								/>
							))}
					</div>
				)}
				<div className="flex flex-1 flex-col p-6 md:p-7">
					{/* The spaces keep the link's name in words */}
					<Caption className="block text-brand-readable">
						{caseStudy.industry}
					</Caption>{" "}
					<H3 className="mt-3 hyphens-auto [overflow-wrap:anywhere]">
						{caseStudy.title}
					</H3>{" "}
					<Muted className="mt-3 line-clamp-4">{caseStudy.excerpt}</Muted>
					<div className="mt-auto flex items-center justify-end pt-6">
						<ArrowRight className="h-4 w-4 text-brand-icon transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1" />
					</div>
				</div>
			</Link>
			{sceneSlug && (
				<ProjectSceneDescription
					id={`card-scene-${sceneSlug}`}
					slug={sceneSlug}
				/>
			)}
		</ScenePlayer>
	);
}

/** The card of the work overview: text first, the picture set in below.
 * The text is the link, stretched over the whole card; the picture sits
 * beside it, so a live scene's pause button stays out of the
 * link and sits on the picture's top corner, clear of the scene. */
export function CaseStudyListCard({
	caseStudy,
	priority = false,
	sizes = CARD_SIZES,
}: {
	caseStudy: CardCaseStudy;
	priority?: boolean;
	sizes?: string;
}) {
	return (
		<div className="surface-card group relative flex min-h-[340px] flex-col overflow-hidden has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring/50 md:min-h-0 lg:in-[[data-lead]:first-child]:grid lg:in-[[data-lead]:first-child]:grid-cols-[calc((100%-2.5rem)/3)_1fr]">
			<Link
				className="flex items-start justify-between gap-4 p-5 outline-none after:absolute after:inset-0 after:z-[1] md:p-6 md:pb-4 lg:in-[[data-lead]:first-child]:p-8 lg:in-[[data-lead]:first-child]:pr-3"
				href={{
					pathname: "/case-studies/[slug]",
					params: { slug: caseStudy.slug },
				}}
			>
				<div className="min-w-0">
					<Caption className="block text-brand-readable">
						{caseStudy.client} &middot; {caseStudy.industry}
					</Caption>
					<H3 className="mt-1.5 hyphens-auto text-lg leading-snug [overflow-wrap:anywhere] md:line-clamp-2 lg:in-[[data-lead]:first-child]:mt-3 lg:in-[[data-lead]:first-child]:line-clamp-none lg:in-[[data-lead]:first-child]:text-[1.75rem] lg:in-[[data-lead]:first-child]:leading-[1.15] lg:in-[[data-lead]:first-child]:tracking-[-0.028em]">
						{caseStudy.title}
					</H3>
					<Muted className="mt-2 line-clamp-2 lg:in-[[data-lead]:first-child]:mt-5 lg:in-[[data-lead]:first-child]:line-clamp-none">
						{caseStudy.excerpt}
					</Muted>
					{/* Two figures from the project, where it has measured ones */}
					{measuredFigures(caseStudy).length > 0 && (
						<dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm lg:in-[[data-lead]:first-child]:mt-6">
							{measuredFigures(caseStudy)
								.slice(0, 2)
								.map((metric) => (
									<div
										className="flex items-baseline gap-1.5"
										key={metric.label}
									>
										<dd className="font-medium text-foreground">
											{metric.value}
										</dd>
										<dt className="text-muted-foreground">{metric.label}</dt>
									</div>
								))}
						</dl>
					)}
				</div>
				<ArrowRight className="h-4 w-4 shrink-0 text-brand-icon transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1" />
			</Link>
			{caseStudy.coverImage && (
				<div className="relative mt-auto pl-5 md:pl-6 lg:in-[[data-lead]:first-child]:pt-10 lg:in-[[data-lead]:first-child]:pl-5">
					{hasProjectScene(caseStudy.slug) && !screenFirst(caseStudy) ? (
						<ScenePlayer
							className="media-frame aspect-[16/10] w-full bg-foreground/[0.04]"
							controls={projectSceneControls(caseStudy.slug)}
						>
							<ProjectScene
								opening={caseStudy.cardImage ?? caseStudy.coverImage}
								priority={priority}
								sizes={sizes}
								slug={caseStudy.slug}
							/>
						</ScenePlayer>
					) : (
						<div className="media-frame relative aspect-[16/10] w-full">
							<PageShot
								alt={`${caseStudy.client}: ${caseStudy.title}`}
								preload={priority}
								sizes={sizes}
								src={caseStudy.coverImage}
							/>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
