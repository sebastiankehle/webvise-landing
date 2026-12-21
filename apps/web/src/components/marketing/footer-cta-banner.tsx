import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";

import { ActionLink } from "@/components/marketing/action";
import { FILM_CREDITS_SLUG } from "@/components/marketing/film-credits";
import { H2 } from "@/components/ui/typography";
import { getCaseStudies } from "@/data/case-studies";

/** Six real project screens, the picture behind every banner. Screencurve's
 * show film stills, which the banner has no room to credit. */
export function bannerCovers(locale: string, offer?: string | null) {
	const projects = getCaseStudies(locale).filter(
		(project) => project.slug !== FILM_CREDITS_SLUG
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
	/** Screens of real projects, laid out as the picture behind the message. */
	covers?: string[];
	headline: ReactNode;
	/** The booking page, unless the banner sits on a page with its own form. */
	href?: ComponentProps<typeof ActionLink>["href"];
	/** Analytics: where on the site this banner sits. */
	location?: string;
	shortPage?: boolean;
	subtext: string;
}

/** One sentence, one action, set on a wall of the studio's own project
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
		<div className="relative isolate overflow-hidden rounded-[24px] bg-[#0b0f14] px-6 py-20 text-center shadow-[0_0_0_1px_rgba(255,255,255,0.08)] md:py-28">
			{covers.length > 0 && (
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -inset-x-[12%] -inset-y-[40%] -z-10 grid -rotate-6 grid-cols-3 content-center gap-4 opacity-45"
				>
					{covers.map((cover, index) => (
						<span
							className="relative aspect-[16/10] overflow-hidden rounded-[14px]"
							key={cover}
						>
							<Image
								alt=""
								className="object-cover object-top"
								fill
								loading={shortPage && index % 3 === 1 ? "eager" : "lazy"}
								sizes="(min-width: 768px) 34vw, 50vw"
								src={cover}
							/>
						</span>
					))}
				</div>
			)}
			{/* Darkens the wall towards the middle so the words stay readable */}
			<div
				aria-hidden="true"
				className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,15,20,0.9)_0%,rgba(11,15,20,0.78)_45%,rgba(11,15,20,0.55)_100%)]"
			/>
			{/* A headline that sets its own line breaks keeps them: no narrow
			    measure breaks its sentences a second time */}
			<H2 className="mx-auto max-w-[20ch] text-white has-[br]:max-w-none">
				{headline}
			</H2>
			<p className="mx-auto mt-4 max-w-[46ch] text-lg text-white/75 leading-[1.6]">
				{subtext}
			</p>
			<ActionLink arrow className="mt-9" href={href} location={location}>
				{buttonText}
			</ActionLink>
		</div>
	);
}

/** The shared close of every inner page. */
export default function FooterCtaBanner(props: CtaBannerProps) {
	return (
		<div className="border-border border-b">
			<div className="mx-auto max-w-[1320px] px-6 py-14 md:py-20">
				<CtaBanner {...props} />
			</div>
		</div>
	);
}
