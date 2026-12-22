import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { CaseStudyImageAction } from "@/components/marketing/case-study-image-action";
import Opening, {
	mainWindow,
	WindowScreen,
	WindowStack,
} from "@/components/marketing/opening";
import { projectWorld } from "@/components/marketing/worlds";
import { type CaseStudy, caseStudyScreen } from "@/data/case-studies";
import { cn } from "@/lib/utils";

/** The opening of a project page: its name and facts beside its real screens.
 * The main one opens the whole page. */
export default function CaseStudyOpening({
	caseStudy,
	children,
}: {
	caseStudy: CaseStudy;
	children: ReactNode;
}) {
	const t = useTranslations("caseStudies");
	const world = projectWorld(caseStudy.slug, caseStudy.images);
	const { back, front, main } = world.windows;
	const cover = caseStudyScreen(caseStudy, main);

	return (
		<Opening
			picture={
				<WindowStack
					screens={[
						caseStudyScreen(caseStudy, back),
						caseStudyScreen(caseStudy, front),
					]}
				>
					{cover && (
						<CaseStudyImageAction
							alt={cover.alt}
							className={cn(
								mainWindow,
								"group cursor-zoom-in text-left outline-none focus-visible:ring-2 focus-visible:ring-foreground"
							)}
							label={t("expandImage")}
							src={caseStudy.fullPageImage ?? cover.src}
						>
							<WindowScreen {...cover} main />
						</CaseStudyImageAction>
					)}
				</WindowStack>
			}
			world={world}
		>
			{children}
		</Opening>
	);
}
