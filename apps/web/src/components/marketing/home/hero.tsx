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
			className="relative overflow-hidden pt-14 pb-16 md:pt-24 md:pb-24"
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
					<h1 className="-mx-3 max-w-[70rem] text-center font-display text-[clamp(1.375rem,7.15vw,4.5rem)] text-foreground leading-[1.1] tracking-[-0.04em] sm:mx-auto sm:text-[clamp(2.5rem,6.65vw,4.5rem)] lg:leading-[1.04]">
						<span className="block text-balance">{t("hero.titleLead")}</span>{" "}
						<span className="block text-balance text-foreground/70">
							{t.rich("hero.titleRest", {
								nb: (chunks) => (
									<span className="whitespace-nowrap">{chunks}</span>
								),
							})}
						</span>
					</h1>
					<p className="mx-auto mt-6 max-w-[58ch] text-balance text-center text-[1.0625rem] text-foreground/75 leading-[1.6] lg:text-lg">
						{t("hero.subtitle")}
					</p>
					<div className="mt-9 flex flex-wrap items-center justify-center gap-3">
						<ActionLink
							arrow
							className="h-11 px-3 text-[0.9375rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_-12px_rgba(14,18,23,0.7)] sm:px-5"
							href="/book"
							location="hero"
							variant="ink"
						>
							{t("hero.cta")}
						</ActionLink>
						<ActionLink
							className="h-11 bg-card px-3 text-[0.9375rem] shadow-[0_0_0_1px_rgba(14,18,23,0.09),0_2px_6px_-2px_rgba(14,18,23,0.14)] hover:bg-card/70 sm:px-5 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)]"
							href="/case-studies"
							location="hero_secondary"
							variant="quiet"
						>
							{t("hero.secondary")}
						</ActionLink>
					</div>
					<div className="mt-6 flex flex-col items-center justify-center gap-y-1 text-center text-sm sm:gap-x-5 lg:flex-row">
						<Link
							className="inline-flex min-h-11 items-center gap-2 rounded-sm text-foreground/80 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-foreground"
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

					<div className="relative mx-auto mt-12 max-w-[1180px] md:mt-16">
						<ScenePlayer>
							<HeroWall label={t("stage.wall")} locale={locale} />
						</ScenePlayer>
					</div>
				</div>
			</GridContainer>
		</section>
	);
}
