import { getLocale, getTranslations } from "next-intl/server";

import { ActionArrow } from "@/components/marketing/action";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { getCaseStudyBySlug } from "@/data/case-studies";
import {
	HOME_TESTIMONIAL_KEYS,
	testimonialProjects,
} from "@/data/testimonials";
import { Link } from "@/i18n/navigation";

export default async function Voices() {
	const [tt, th, locale] = await Promise.all([
		getTranslations("testimonials"),
		getTranslations("home"),
		getLocale(),
	]);
	const quotes = HOME_TESTIMONIAL_KEYS.map((key) => {
		const author = tt(`items.${key}.author`);
		return {
			author,
			project: testimonialProjects[author],
			quote: tt(`items.${key}.quote`),
			role: `${tt(`items.${key}.role`)}, ${tt(`items.${key}.company`)}`,
		};
	});
	const oldWorldLabs = getCaseStudyBySlug("old-world-labs", locale);
	if (oldWorldLabs?.testimonial) {
		quotes.push({ ...oldWorldLabs.testimonial, project: oldWorldLabs.slug });
	}
	return (
		<SectionWrapper id="voices" surface="alternate">
			<SectionHeading title={tt("title")} />
			<StaggerChildren className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
				{quotes.map(({ author, project, quote, role }) => (
					<figure
						className="surface-card flex flex-col justify-between gap-8 p-6 md:p-7"
						key={author}
					>
						<div>
							<span
								aria-hidden="true"
								className="block select-none font-display text-3xl text-brand-icon leading-none"
							>
								&ldquo;
							</span>
							<blockquote className="mt-3 text-[1.0625rem] text-foreground leading-[1.55]">
								{quote}
							</blockquote>
						</div>
						<div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
							<QuoteAuthor author={author} detail={role} />
							{project && (
								<Link
									className="group/arrow inline-flex items-center gap-1.5 text-foreground text-sm outline-none focus-visible:underline focus-visible:underline-offset-4"
									href={{
										pathname: "/case-studies/[slug]",
										params: { slug: project },
									}}
								>
									{th("stage.link")}
									<ActionArrow />
								</Link>
							)}
						</div>
					</figure>
				))}
			</StaggerChildren>
		</SectionWrapper>
	);
}
