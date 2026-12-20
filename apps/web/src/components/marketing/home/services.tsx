import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ActionArrow, ArrowLink } from "@/components/marketing/action";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { versioned } from "@/data/asset-version";
import { offeringGroups } from "@/data/offerings";
import { Link } from "@/i18n/navigation";
import { offeringTitle } from "@/lib/offering-content";

export default async function Services() {
	const [t, systems, nav, locale] = await Promise.all([
		getTranslations("services"),
		getTranslations("customSystems"),
		getTranslations("nav"),
		getLocale(),
	]);

	const backdrop = {
		launch: "bg-[#dce4ec]",
		operate: "bg-[#e4e0fa]",
		automate: "bg-[#e2eeff]",
	};
	const screens = {
		launch: `/images/home/services/mpb-projects-${locale}.jpg`,
		operate: versioned(
			`/images/case-studies/screencurve/ask-the-film-scene${locale === "de" ? "-de" : ""}.webp`
		),
		automate: `/images/case-studies/vellkeep/atlas${locale === "de" ? "-de" : ""}.webp`,
	};

	return (
		<SectionWrapper id="services" surface="alternate">
			<SectionHeading
				action={<ArrowLink href="/services">{nav("menuAll")}</ArrowLink>}
				title={t("title")}
			/>
			<StaggerChildren className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
				{offeringGroups.map(({ key, items }) => (
					<section
						className="surface-card flex min-w-0 scroll-mt-24 flex-col p-2"
						id={`services-${key}`}
						key={key}
					>
						<Link
							className="group/arrow flex flex-1 flex-col rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
							href={{ pathname: "/lp/[offer]", params: { offer: key } }}
							prefetch={false}
						>
							<div
								className={`grid aspect-[16/10] place-items-center overflow-hidden rounded-[14px] ${backdrop[key]}`}
							>
								<div
									className={
										key === "automate"
											? "relative size-full"
											: "relative aspect-[1.966] w-[92%] overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5"
									}
								>
									<Image
										alt=""
										className="object-contain"
										fill
										quality={90}
										sizes="(min-width:1322px) 392px, (min-width:1024px) 31vw, calc(100vw - 64px)"
										src={screens[key]}
									/>
								</div>
							</div>
							<div className="px-4 pt-5 pb-4 md:px-3 lg:px-5 lg:pt-6 lg:pb-5">
								<div className="flex items-center justify-between gap-2 text-brand-readable text-sm">
									{t(`groups.${key}.title`)}
									<ActionArrow />
								</div>
								<h3 className="mt-2 text-balance font-display text-2xl leading-tight tracking-tight md:text-xl lg:text-2xl">
									{t(`groups.${key}.line`)}
								</h3>
								<p className="mt-3 text-pretty text-base text-muted-foreground leading-relaxed">
									{t(`groups.${key}.description`)}
								</p>
							</div>
						</Link>
						<ul className="mx-4 mb-2 border-foreground/[0.08] border-t md:mx-3 lg:mx-5">
							{items.map((item) => (
								<li
									className="border-foreground/[0.08] border-b last:border-b-0"
									key={item.slug}
								>
									<Link
										className="group/arrow flex min-h-12 items-center justify-between gap-3 rounded-sm py-3 text-base leading-snug outline-none hover:text-brand-readable focus-visible:ring-2 focus-visible:ring-foreground"
										href={{
											pathname: "/services/[slug]",
											params: { slug: item.slug },
										}}
										prefetch={false}
									>
										{offeringTitle(item, t, systems)}
										<span className="shrink-0 text-muted-foreground">
											<ActionArrow />
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				))}
			</StaggerChildren>
		</SectionWrapper>
	);
}
