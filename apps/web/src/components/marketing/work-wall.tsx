import type { ReactNode } from "react";
import { ActionArrow } from "@/components/marketing/action";
import ProjectScene, {
	ProjectSceneDescription,
} from "@/components/marketing/home/scenes/project-scene";
import {
	hasProjectScene,
	type ProjectSceneSlug,
	projectSceneControls,
} from "@/components/marketing/home/scenes/project-scene-slugs";
import PageShot from "@/components/marketing/page-shot";
import { ScenePlayer } from "@/components/marketing/scene-player";
import StaggerChildren from "@/components/marketing/stagger-children";
import type { CaseStudy } from "@/data/case-studies";
import { Link } from "@/i18n/navigation";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 768px) 50vw, 100vw";
const LARGE_SIZES = `(min-width: 1322px) ${gridSize(920)}, (min-width: 768px) 70vw, 100vw`;

type Project = Pick<
	CaseStudy,
	"cardImage" | "client" | "coverImage" | "title" | "slug"
> & {
	/** One of its screens to show in place of the scene. */
	still?: string;
};

/** A project's live scene or, without one, its site's first screen. */
function Picture({
	project,
	scene,
	sizes,
}: {
	project: Project;
	scene: ProjectSceneSlug | undefined;
	sizes: string;
}) {
	const cover = project.still ?? project.coverImage ?? "";
	return scene ? (
		<ProjectScene
			inLink
			opening={project.cardImage ?? cover}
			sizes={sizes}
			slug={scene}
		/>
	) : (
		<PageShot
			alt={`${project.client}: ${project.title}`}
			sizes={sizes}
			src={cover}
		/>
	);
}

/** A tile's columns out of twelve. Where threes would leave a gap, the first
 * rows hold two. */
function bentoSpan(index: number, count: number) {
	if (count === 1) {
		return "lg:col-span-12";
	}
	const halves = [0, 4, 2][count % 3];
	if (halves) {
		return index < halves ? "lg:col-span-6" : "lg:col-span-4";
	}
	return index === 0 ? "lg:col-span-8 lg:row-span-2" : "lg:col-span-4";
}

/** The work as a wall. Each project shows its best part and leads to its case
 * study. Two to a row by default; as a bento the first project is large, two
 * sit beside it and three run below. */
export default function WorkWall({
	bento = false,
	last,
	projects,
}: {
	bento?: boolean;
	/** A tile of its own after the projects, a third of a row wide. */
	last?: ReactNode;
	projects: Project[];
}) {
	const count = projects.length + (last ? 1 : 0);
	const single = count === 1;
	return (
		<StaggerChildren
			className={cn(
				"grid grid-cols-1 gap-x-5 gap-y-8",
				!single && "md:grid-cols-2",
				bento && "lg:grid-cols-12"
			)}
		>
			{projects.map((project, index) => {
				const large = bento && index === 0 && count % 3 === 0;
				const scene =
					!project.still && hasProjectScene(project.slug)
						? project.slug
						: undefined;
				return project.coverImage ? (
					// The scene's buttons sit beside the link, over the picture's corner
					<ScenePlayer
						className={cn(
							"flex min-w-0 flex-col",
							bento && bentoSpan(index, count)
						)}
						controls={scene ? projectSceneControls(scene, true) : false}
						key={project.slug}
						mobile="full"
					>
						<Link
							aria-describedby={scene && `wall-scene-${scene}`}
							// Client and title are inline text, which Chromium joins
							// without a space; the label keeps the name in words
							aria-label={`${project.client}, ${project.title}`}
							className="group/arrow flex min-w-0 flex-1 flex-col outline-none"
							href={{
								pathname: "/case-studies/[slug]",
								params: { slug: project.slug },
							}}
						>
							<span
								className={cn(
									"block rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] transition-shadow duration-200 ease-out group-hover/arrow:shadow-[0_0_0_1px_rgba(14,18,23,0.1),0_32px_64px_-36px_rgba(14,18,23,0.5)] group-focus-visible/arrow:ring-2 group-focus-visible/arrow:ring-ring/70 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
									large && "lg:flex lg:flex-1 lg:flex-col"
								)}
							>
								<span
									className={cn(
										"relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-foreground/[0.04]",
										// The large tile fills the height of the two beside it
										large && "lg:aspect-auto lg:flex-1"
									)}
								>
									<Picture
										project={project}
										scene={scene}
										sizes={large || single ? LARGE_SIZES : SIZES}
									/>
								</span>
							</span>
							<span className="mt-3 flex items-center justify-between gap-4 px-2">
								<span className="flex min-w-0 flex-col gap-1 text-base text-foreground">
									{project.client}
									<span className="text-muted-foreground text-sm leading-snug">
										{project.title}
									</span>
								</span>
								<span className="text-foreground/50 transition-colors group-hover/arrow:text-foreground">
									<ActionArrow />
								</span>
							</span>
						</Link>
						<ProjectSceneDescription
							id={`wall-scene-${project.slug}`}
							slug={scene}
						/>
					</ScenePlayer>
				) : null;
			})}
			{last}
		</StaggerChildren>
	);
}
