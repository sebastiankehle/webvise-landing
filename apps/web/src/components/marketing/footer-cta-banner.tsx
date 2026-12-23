import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";

import { ActionLink } from "@/components/marketing/action";
import { FILM_CREDITS_SLUG } from "@/components/marketing/film-credits";
import { H2 } from "@/components/ui/typography";
import { getCaseStudies } from "@/data/case-studies";

/** Screens the banner leaves out: Screencurve's show film stills, which it has
 * no room to credit, and Rautenberg's note graph is near black on black. */
const LEFT_OUT = new Set([FILM_CREDITS_SLUG, "rautenberg-pitch-engine"]);

/** Six real project screens, the picture beside every banner's message. */
export function bannerCovers(locale: string, offer?: string | null) {
	const projects = getCaseStudies(locale).filter(
		(project) => !LEFT_OUT.has(project.slug)
	);
	if (offer) {
		projects.sort(
			(a, b) =>
				Number(b.services.includes(offer)) - Number(a.services.includes(offer))
		);
	}
	return projects
		.flatMap((project) => (project.coverImage ? [project.coverImage] : []))
		.slice(0, 6);
}

interface CtaBannerProps {
	buttonText: string;
	/** Screens of real projects, laid out as the picture beside the message. */
	covers?: string[];
	headline: ReactNode;
	/** The booking page, unless the banner sits on a page with its own form. */
	href?: ComponentProps<typeof ActionLink>["href"];
	/** Analytics: where on the site this banner sits. */
	location?: string;
	shortPage?: boolean;
	subtext: string;
}

/** One sentence, one action, beside a wall of the studio's own project
 * screens. */
export function CtaBanner({
	buttonText,
	covers = [],
	headline,
	href = "/book",
	location = "footer",
	shortPage = false,
	subtext,
}: CtaBannerProps) {
	return (
		<div className="relative isolate overflow-hidden rounded-[24px] bg-[#0b0f14] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] md:rounded-[28px]">
			<div className="relative z-10 px-6 pt-12 pb-10 md:w-[52%] md:py-20 md:pl-14 lg:w-[46%] lg:pl-16">
				{/* A headline that sets its own line breaks keeps them: no narrow
				    measure breaks its sentences a second time */}
				<H2 className="max-w-[20ch] text-white has-[br]:max-w-none">
					{headline}
				</H2>
				<p className="mt-4 max-w-[44ch] text-lg text-white/75 leading-[1.6]">
					{subtext}
				</p>
				<ActionLink arrow className="mt-9" href={href} location={location}>
					{buttonText}
				</ActionLink>
			</div>
			{covers.length > 0 && (
				<div
					aria-hidden="true"
					className="pointer-events-none relative h-52 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[58%] md:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
				>
					<div className="absolute -inset-x-[6%] top-2 grid -rotate-6 grid-cols-2 gap-3 md:-top-[12%] md:-right-[14%] md:left-0 md:gap-5">
						{covers.map((cover, index) => (
							<span
								className="relative aspect-page overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)] md:rounded-[14px]"
								key={cover}
							>
								<Image
									alt=""
									className="object-cover object-top"
									fill
									loading={shortPage && index < 2 ? "eager" : "lazy"}
									sizes="(min-width: 768px) 34vw, 50vw"
									src={cover}
								/>
							</span>
						))}
					</div>
				</div>
			)}
		</div>
	);
}

/** The shared close of every inner page. */
export default function FooterCtaBanner(props: CtaBannerProps) {
	return (
		<div className="border-border border-b">
			<div className="mx-auto max-w-(--site-width) px-6 py-14 md:py-20">
				<CtaBanner {...props} />
			</div>
		</div>
	);
}
