import { getLocale, getTranslations } from "next-intl/server";

import { ActionArrow } from "@/components/marketing/action";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { QuoteSlider } from "@/components/marketing/quote-slider";
import { ScenePlayer } from "@/components/marketing/scene-player";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import "./voices.css";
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
		const personal = tt.has(`items.${key}.excerpt`);
		return {
			author,
			project: testimonialProjects[author],
			quote: tt(personal ? `items.${key}.excerpt` : `items.${key}.quote`),
			role: personal
				? tt(`items.${key}.role`)
				: `${tt(`items.${key}.role`)}, ${tt(`items.${key}.company`)}`,
		};
	});
	const oldWorldLabs = getCaseStudyBySlug("old-world-labs", locale);
	if (oldWorldLabs?.testimonial) {
		quotes.push({ ...oldWorldLabs.testimonial, project: oldWorldLabs.slug });
	}
	return (
		<SectionWrapper id="voices" surface="alternate">
			<ScenePlayer className="voice-player" controls="voice-play right-0 top-0">
				<QuoteSlider
					heading={<SectionHeading title={tt("title")} />}
					next={tt("next")}
					previous={tt("previous")}
				>
					{quotes.map(({ author, project, quote, role }) => (
						<li
							className="voice-slide min-w-0 shrink-0 snap-start"
							key={author}
						>
							<figure className="surface-card flex h-full flex-col justify-between gap-6 p-5 md:p-6">
								<div>
									<span
										aria-hidden="true"
										className="block select-none font-display text-3xl text-brand-icon leading-none"
									>
										&ldquo;
									</span>
									<blockquote className="mt-2 text-base text-foreground leading-[1.55]">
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
						</li>
					))}
				</QuoteSlider>
			</ScenePlayer>
		</SectionWrapper>
	);
}
