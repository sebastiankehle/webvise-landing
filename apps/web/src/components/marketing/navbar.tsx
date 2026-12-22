import { getLocale, getTranslations } from "next-intl/server";
import NavbarShell, {
	type NavbarServiceGroup,
} from "@/components/marketing/navbar-shell";
import { getCaseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { industries, industryCover } from "@/data/industries";
import { getOfferingTranslationKey, offeringGroups } from "@/data/offerings";
import { serviceScreens } from "@/data/service-screens";

export default async function Navbar() {
	const [locale, t, ts, tc, ti] = await Promise.all([
		getLocale(),
		getTranslations("nav"),
		getTranslations("services"),
		getTranslations("customSystems"),
		getTranslations("industries"),
	]);

	const images = serviceScreens(locale);
	const groups: NavbarServiceGroup[] = offeringGroups.map((group) => ({
		key: group.key,
		image: images[group.key],
		title: ts(`groups.${group.key}.title`),
		line: ts(`groups.${group.key}.line`),
		items: group.items.map((item) => {
			const key = getOfferingTranslationKey(item);
			return {
				slug: item.slug,
				title:
					item.kind === "service"
						? ts(`${key}.title`)
						: tc(`items.${key}.title`),
			};
		}),
	}));

	// Projects with a menu subtitle fill the grid. The rest stay in the list.
	const projects = getCaseStudies(locale).map((project) => {
		const subtitleKey = `menuProjects.${project.slug}`;
		return {
			client: project.client,
			image: project.menuImage ?? project.coverImage,
			page: !project.menuImage,
			slug: project.slug,
			subtitle: t.has(subtitleKey) ? t(subtitleKey) : undefined,
		};
	});

	return (
		<NavbarShell
			groups={groups}
			industries={industries.map((industry) => {
				const proof = getCaseStudyBySlug(industry.proof[0], locale);
				const cover = industryCover(industry, locale);
				return {
					image: cover ?? proof?.menuImage ?? proof?.coverImage,
					page: Boolean(cover) || !proof?.menuImage,
					line: ti(`items.${industry.slug}.title`),
					name: ti(`items.${industry.slug}.name`),
					slug: industry.slug,
				};
			})}
			labels={{
				about: t("about"),
				blog: t("blog"),
				bookCall: t("bookCall"),
				closeMenu: t("aria.closeMenu"),
				home: t("aria.home"),
				industries: ti("label"),
				menuPrompt: t("menuPrompt"),
				menuPromptCta: t("menuPromptCta"),
				menuAll: t("menuAll"),
				menuAllIndustries: t("menuAllIndustries"),
				menuAllWork: t("menuAllWork"),
				menuMoreWork: t("menuMoreWork"),
				main: t("aria.main"),
				mobile: t("aria.mobile"),
				openMenu: t("aria.openMenu"),
				services: t("services"),
				work: t("caseStudies"),
			}}
			projects={projects}
		/>
	);
}
