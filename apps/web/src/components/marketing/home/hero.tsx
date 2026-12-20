import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { ActionLink } from "@/components/marketing/action";
import HeroWall from "@/components/marketing/home/hero-wall";
import { ScenePlayer } from "@/components/marketing/scene-player";
import { GridContainer } from "@/components/marketing/section-wrapper";
import { Link } from "@/i18n/navigation";

export default async function Hero() {
	const t = await getTranslations("home");
	const locale = await getLocale();

	return (
		<section
			className="relative overflow-hidden pt-8 pb-10 md:pt-12 md:pb-14"
			id="hero"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 h-[46rem]"
				style={{
					backgroundImage:
						"linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
					backgroundSize: "64px 64px",
					backgroundPosition: "center top",
					maskImage:
						"radial-gradient(55% 60% at 50% 38%, black 20%, transparent 100%)",
				}}
			/>
			<GridContainer>
				{/* CSS-only entrance: the first screen never waits for script */}
				<div className="stagger-visible">
					<h1 className="-mx-3 max-w-[70rem] text-balance text-center font-display text-[clamp(1.3rem,6.4vw,2.875rem)] text-foreground leading-[1.1] tracking-[-0.04em] sm:mx-auto sm:text-[clamp(2.125rem,4.7vw,3.25rem)] lg:leading-[1.06]">
						<span className="sm:block">{t("hero.titleLead")}</span>{" "}
						<span className="text-foreground/70 sm:block">
							{t.rich("hero.titleRest", {
								nb: (chunks) => (
									<span className="whitespace-nowrap">{chunks}</span>
								),
							})}
						</span>
					</h1>
					<p className="mx-auto mt-4 max-w-[60ch] text-balance text-center text-base text-foreground/75 leading-normal lg:text-[1.0625rem]">
						{t("hero.subtitle")}
					</p>
					<div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-5">
						<ActionLink
							arrow
							className="h-11 px-3 text-[0.9375rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_-12px_rgba(14,18,23,0.7)] max-[365px]:px-2 max-[365px]:text-sm sm:px-5"
							href="/book"
							location="hero"
							variant="ink"
						>
							{t("hero.assessment")}
						</ActionLink>
						<ActionLink
							className="h-11 bg-transparent px-0 text-[0.9375rem] hover:bg-transparent hover:underline max-[410px]:text-sm"
							href="/case-studies"
							location="hero_secondary"
							variant="quiet"
						>
							<span className="max-[389px]:hidden">{t("hero.secondary")}</span>
							<span className="min-[390px]:hidden">
								{t("hero.shortProjects")}
							</span>
						</ActionLink>
					</div>
					<div className="mt-3 flex flex-col items-center justify-center text-center text-sm sm:gap-x-5 md:flex-row">
						<Link
							className="inline-flex min-h-11 items-center gap-2 rounded-sm text-foreground/80 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-foreground max-[365px]:-mx-3"
							href="/about"
						>
							<Image
								alt=""
								className="size-7 rounded-full object-cover"
								height={28}
								src="/images/founder.jpeg"
								width={28}
							/>
							{t("hero.direct")}
						</Link>
						<span className="text-balance text-muted-foreground">
							{t.rich("hero.facts.3", {
								nb: (chunks) => (
									<span className="whitespace-nowrap">{chunks}</span>
								),
							})}
						</span>
					</div>

					<ScenePlayer
						className="mx-auto mt-6 max-w-[1030px] md:mt-9"
						controls="right-[2%] bottom-0 max-sm:top-0 max-sm:bottom-auto max-sm:flex-col"
					>
						<HeroWall label={t("stage.wall")} locale={locale} />
					</ScenePlayer>
				</div>
			</GridContainer>
		</section>
	);
}
