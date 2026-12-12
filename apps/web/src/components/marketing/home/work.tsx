import { getLocale, getTranslations } from "next-intl/server";

import { ArrowLink } from "@/components/marketing/action";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import WorkWall from "@/components/marketing/work-wall";
import { CASE_STUDY_COLLECTIONS, getCaseStudies } from "@/data/case-studies";

const homeProjects = new Set<string>([
	...CASE_STUDY_COLLECTIONS.featured,
	"old-world-labs",
	"vellkeep",
]);

export default async function Work() {
	const [t, locale] = await Promise.all([
		getTranslations("caseStudies"),
		getLocale(),
	]);
	const featured = getCaseStudies(locale).filter(({ slug }) =>
		homeProjects.has(slug)
	);

	if (featured.length === 0) {
		return null;
	}

	return (
		<SectionWrapper hatch id="case-studies" surface="inverted">
			<SectionHeading
				action={<ArrowLink href="/case-studies">{t("viewAll")}</ArrowLink>}
				description={t("subtitle")}
				title={t("title")}
			/>
			{/* Six projects as a bento: one large, two beside it, three below */}
			<div className="mt-10 md:mt-16">
				<WorkWall bento projects={featured} />
			</div>
		</SectionWrapper>
	);
}
