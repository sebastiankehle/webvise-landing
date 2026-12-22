import { getTranslations } from "next-intl/server";
import type { ComponentProps } from "react";

import CraftStage from "@/components/marketing/home/craft-stage";
import { damperParts } from "@/components/marketing/home/damper-parts";
import BentoScene from "@/components/marketing/home/scenes/bento-scene";
import { MarketingArrowLink } from "@/components/marketing/marketing-arrow-link";
import SectionWrapper from "@/components/marketing/section-wrapper";
import { H2 } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/** What most projects run on, four of each so a row stays one line. */
const stack = [
	{ key: "frontend", items: ["Next.js", "React", "TypeScript", "Tailwind"] },
	{ key: "backend", items: ["Hono", "Drizzle", "PostgreSQL", "Better Auth"] },
	{ key: "ai", items: ["OpenAI", "Anthropic", "Vercel AI SDK", "n8n"] },
	{ key: "infrastructure", items: ["Vercel", "Docker", "Sentry", "PostHog"] },
];

const directKeys = ["1", "2", "3"];
const supportKeys = ["monitoring", "improvements", "extensions"];

const tile =
	"rounded-[20px] bg-card p-2 shadow-[0_0_0_1px_rgba(14,18,23,0.06),0_24px_48px_-36px_rgba(14,18,23,0.35)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]";
const frame =
	"relative overflow-hidden rounded-[14px] bg-foreground/[0.04] shadow-[inset_0_0_0_1px_rgba(14,18,23,0.05)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]";
const title = "font-display text-foreground text-xl leading-snug";
const text = "mt-2 text-base text-muted-foreground leading-[1.6]";
const copy = "flex flex-col px-4 pt-4 pb-3";
const link = "mt-auto pt-3 text-base";

/** A live scene in its frame. A frame taller than the scene shows its spare
 * room above the window, a lower one cuts the window's foot. */
function Picture({
	className,
	kind,
}: {
	className: string;
	kind: ComponentProps<typeof BentoScene>["kind"];
}) {
	return (
		<div className={cn(frame, "[container-type:size]", className)}>
			<div className="absolute inset-x-0 top-[max(0px,100%-62.5cqw)] aspect-[16/10]">
				<BentoScene kind={kind} />
			</div>
		</div>
	);
}

/** How the work gets built and kept running, one thought per tile. Each
 * picture is a live piece of a real project, set in as it is. */
export default async function Bento() {
	const [te, ts, tp, th, parts] = await Promise.all([
		getTranslations("engineerLed"),
		getTranslations("techStack"),
		getTranslations("support"),
		getTranslations("home.bento"),
		damperParts(),
	]);

	return (
		<>
			{/* A product that explains itself */}
			<CraftStage
				id="engineer-led"
				parts={parts}
				path={th("damper.path")}
				steps={["0", "1", "2"].map((key) => ({
					text: th(`damper.steps.${key}.text`),
					title: th(`damper.steps.${key}.title`),
				}))}
			>
				<H2>{th("damper.title")}</H2>
				<p className="mt-5 text-lg leading-[1.6] opacity-85">
					{th("damper.description")}
				</p>
				<MarketingArrowLink
					className="mt-5 self-start text-base text-current hover:text-current"
					href={{
						pathname: "/case-studies/[slug]",
						params: { slug: "kernspan" },
					}}
				>
					{th("damper.link")}
				</MarketingArrowLink>
			</CraftStage>
			<SectionWrapper id="build">
				<div className="grid gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
					{/* Who you work with */}
					<article className="flex flex-col rounded-[20px] bg-foreground p-6 text-background md:col-span-3 lg:col-span-4">
						<h3 className="font-display text-xl leading-snug">
							{te("bullets.0")}
						</h3>
						<p className="mt-2 text-background/75 text-base leading-[1.6]">
							{te("paragraphs.0")}
						</p>
						<ul className="mt-4">
							{directKeys.map((key) => (
								<li
									className="border-background/15 border-t py-2 text-base"
									key={key}
								>
									{te(`bullets.${key}`)}
								</li>
							))}
						</ul>
						<MarketingArrowLink
							className={cn(link, "text-background hover:text-background/80")}
							href="/about"
						>
							{te("cta")}
						</MarketingArrowLink>
					</article>

					{/* AI in the build, judgement with the engineer */}
					<article
						className={cn(
							tile,
							"grid gap-2 md:col-span-3 md:grid-rows-[1fr_auto] lg:col-span-8 lg:grid-cols-[1fr_1.65fr] lg:grid-rows-1"
						)}
					>
						<Picture
							className="h-44 md:h-auto md:min-h-44 lg:order-2"
							kind="takeoff"
						/>
						<div className={copy}>
							<h3 className={title}>{te("bullets.5")}</h3>
							<p className={text}>{te("paragraphs.1")}</p>
							<MarketingArrowLink
								className={link}
								href={{
									pathname: "/case-studies/[slug]",
									params: { slug: "maerkische-projekt-bau" },
								}}
							>
								{te("estimateLink")}
							</MarketingArrowLink>
						</div>
					</article>

					{/* The stack */}
					<article
						className={cn(tile, "flex flex-col md:col-span-2 lg:col-span-4")}
					>
						<dl className={cn(frame, "px-4 py-1.5")}>
							{stack.map((group) => (
								<div
									className="flex flex-wrap justify-between gap-x-4 border-foreground/[0.08] border-t py-2 text-sm leading-5 first:border-t-0"
									key={group.key}
								>
									<dt className="text-muted-foreground">{ts(group.key)}</dt>
									<dd className="text-foreground">{group.items.join(", ")}</dd>
								</div>
							))}
						</dl>
						<div className={cn(copy, "grow")}>
							<h3 className={title}>{ts("title")}</h3>
							<p className={cn(text, "md:max-lg:hidden")}>{ts("subtitle")}</p>
							<MarketingArrowLink className={link} href="/case-studies">
								{ts("proofLink")}
							</MarketingArrowLink>
						</div>
					</article>

					{/* From the interface to deployment */}
					<article
						className={cn(tile, "flex flex-col md:col-span-2 lg:col-span-4")}
					>
						<Picture className="h-44 md:h-auto md:grow" kind="summary" />
						<div className={copy}>
							<h3 className={title}>{te("bullets.4")}</h3>
							<MarketingArrowLink
								className={link}
								href={{
									pathname: "/case-studies/[slug]",
									params: { slug: "finanzierungszertifikat" },
								}}
							>
								{te("applicationLink")}
							</MarketingArrowLink>
						</div>
					</article>

					{/* After launch */}
					<article
						className={cn(
							tile,
							"flex flex-col p-6 md:col-span-2 lg:col-span-4"
						)}
					>
						<h3 className={title}>{tp("title")}</h3>
						<dl className="mt-3">
							{supportKeys.map((key) => (
								<div
									className="border-foreground/[0.08] border-t py-2"
									key={key}
								>
									<dt className="text-base text-foreground">
										{tp(`items.${key}.title`)}
									</dt>
									<dd className="mt-0.5 text-muted-foreground text-sm leading-5">
										{tp(`items.${key}.description`)}
									</dd>
								</div>
							))}
						</dl>
						<MarketingArrowLink className={link} href="/book">
							{tp("contactLink")}
						</MarketingArrowLink>
					</article>
				</div>
			</SectionWrapper>
		</>
	);
}
