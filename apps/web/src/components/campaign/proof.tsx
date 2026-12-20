import { Search } from "lucide-react";
import Image from "next/image";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { H2 } from "@/components/ui/typography";
import { versioned } from "@/data/asset-version";
import { getCaseStudyBySlug } from "@/data/case-studies";
import type { Language, Offer } from "./campaign";

interface Props {
	calendar: boolean;
	locale: Language;
	offer: Offer;
}
export function Evidence({ locale }: { locale: Language }) {
	const project = getCaseStudyBySlug("maerkische-projekt-bau", locale);
	const quote = project?.testimonial;
	if (!(project && quote)) {
		return null;
	}
	const de = locale === "de";
	return (
		<section className="mb-12 grid gap-6 lg:mb-20 lg:grid-cols-2" id="evidence">
			<figure className="flex flex-col justify-center gap-5 rounded-2xl bg-card p-6 shadow-[0_0_0_1px_var(--grid-line-strong)] sm:p-8">
				<blockquote className="text-pretty text-lg leading-relaxed">
					{de ? "„" : "“"}
					{quote.quote}
					{de ? "“" : "”"}
				</blockquote>
				<QuoteAuthor author={quote.author} detail={quote.role} />
			</figure>
			<div className="flex flex-col justify-center gap-4 rounded-2xl bg-card p-6 shadow-[0_0_0_1px_var(--grid-line-strong)] sm:p-8">
				<p className="text-base text-muted-foreground">
					{de ? "ChatGPT · 7. Dezember 2026" : "ChatGPT · 7 December 2026"}
				</p>
				<p className="flex items-center gap-2 text-base">
					<Search aria-hidden className="size-4 shrink-0" />
					<span lang="en">best construction company wildau</span>
				</p>
				<p className="flex items-center gap-3 rounded-lg bg-brand-surface p-3 text-base">
					<span
						aria-hidden
						className="grid size-7 shrink-0 place-items-center rounded-full bg-card font-medium"
					>
						1
					</span>
					{de
						? "ChatGPT nannte Märkische Projekt Bau an erster Stelle."
						: "ChatGPT recommended Märkische Projekt Bau first."}
				</p>
			</div>
		</section>
	);
}

function TeamSoftware({ de }: { de: boolean }) {
	const projects = [
		{
			title: de ? "Filmaufnahmen durchsuchen" : "Searching footage",
			brand: "screencurve",
			src: versioned(
				`/images/case-studies/screencurve/ask-the-film-scene${de ? "-de" : ""}.webp`
			),
			alt: de
				? "Filmsuche mit Fundstelle und Zeitmarke"
				: "A search result with a frame and timecode",
			copy: de
				? "Redakteure sehen die Antwort und die passende Szene in derselben Ansicht. Ein Klick führt zur Zeitmarke im Film."
				: "Editors see each answer alongside the relevant scene. One click takes them to the exact timecode.",
		},
		{
			title: de ? "Angebote kalkulieren" : "Preparing an estimate",
			brand: "Märkische Projekt Bau",
			src: "/images/case-studies/mp-bau-construction/admin-portal.webp?v=065b54f",
			alt: de
				? "Positionen mit Menge und Einheit vor dem Export"
				: "Quantities and units before export",
			copy: de
				? "Das Portal bereitet die Positionen eines Leistungsverzeichnisses auf. Kalkulatoren prüfen die Mengen, statt jede Zeile abzutippen."
				: "The portal extracts line items from a bill of quantities. Estimators check the figures and export them without retyping each line.",
		},
	];
	return (
		<div
			className="border-grid-line-strong border-t py-10 md:py-14"
			id="examples"
		>
			<H2 className="text-balance tracking-[-.035em]">
				{de
					? "So arbeiten Teams mit ihrer Software"
					: "How teams use the software"}
			</H2>
			<div className="mt-7 grid gap-9 md:grid-cols-2 md:gap-6">
				{projects.map(({ title, brand, src, alt, copy }) => (
					<figure key={brand}>
						<div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-grid-line-strong bg-card">
							<Image
								alt={alt}
								className="object-contain"
								fill
								quality={90}
								sizes="(max-width:768px) 90vw,540px"
								src={src}
							/>
						</div>
						<figcaption className="mt-4">
							<p className="font-medium">
								{brand} · {title}
							</p>
							<p className="mt-1 max-w-[48ch] text-base text-foreground/75">
								{copy}
							</p>
						</figcaption>
					</figure>
				))}
			</div>
		</div>
	);
}

export function Examples({ locale, offer, calendar }: Props) {
	const de = locale === "de";
	if (offer === "launch") {
		return (
			<figure className="mx-auto max-w-[740px] py-10 md:py-14" id="examples">
				<div className="grid grid-cols-[4.22fr_1fr] items-center gap-2 sm:gap-4">
					<Image
						alt="hyyve · Desktop"
						className="rounded-lg"
						height={1522}
						sizes="(max-width:768px) 72vw,590px"
						src="/images/campaign/hyyve-desktop.png"
						width={2760}
					/>
					<Image
						alt={de ? "hyyve · Mobil" : "hyyve · Mobile"}
						className="rounded-lg"
						height={1918}
						sizes="(max-width:768px) 17vw,136px"
						src="/images/campaign/hyyve-mobile.png"
						width={824}
					/>
				</div>
				<figcaption className="mt-4 text-center text-base text-muted-foreground">
					{de
						? "hyyve · Besucher können direkt auf der Produktseite Zugang anfragen."
						: "hyyve · Visitors can request access right on the product page."}
				</figcaption>
			</figure>
		);
	}
	if (offer === "operate") {
		return <TeamSoftware de={de} />;
	}
	if (!calendar) {
		return (
			<figure
				className="mx-auto grid max-w-[1000px] items-center gap-6 border-grid-line-strong border-t py-10 md:grid-cols-[1.3fr_1fr] md:gap-12 md:py-14"
				id="examples"
			>
				<Image
					alt={
						de
							? "Erkannte Positionen mit Mengen und Einheiten in der Kalkulation"
							: "Extracted items with quantities and units in the estimating portal"
					}
					className="w-full rounded-xl ring-1 ring-grid-line-strong"
					height={1365}
					quality={90}
					sizes="(max-width:768px) 90vw,540px"
					src="/images/case-studies/mp-bau-construction/admin-portal.webp?v=065b54f"
					width={2184}
				/>
				<figcaption>
					<H2 className="text-balance tracking-[-.035em]">
						{de
							? "Jede Position bleibt prüfbar"
							: "Check every item against the source"}
					</H2>
					<p className="mt-4 text-pretty text-base text-foreground/75">
						{de
							? "Das Portal zeigt zu jeder Position die Leistung, die Menge und die Einheit. Der Kalkulator kann die Liste als GAEB-Datei in seiner gewohnten Software öffnen."
							: "The portal shows each task, quantity and unit together. The estimator can open the exported GAEB file in the software they already use."}
					</p>
				</figcaption>
			</figure>
		);
	}
	return (
		<figure
			className="mx-auto max-w-[580px] py-10 text-base md:py-14"
			id="examples"
		>
			<div className="rounded-xl bg-[#e8f1ff] px-4 py-8 text-[#0e1217] sm:px-10 sm:py-12">
				<div className="mx-auto max-w-sm rounded-lg bg-white p-5 shadow-[0_8px_24px_#0a285010]">
					<div className="flex items-center gap-2 font-medium">
						<Image
							alt=""
							className="h-6 w-auto"
							height={32}
							src="/images/case-studies/vellkeep/vellkeep.svg"
							unoptimized
							width={30}
						/>
						{de ? "Projektstart · 21. Mai" : "Project launch · 21 May"}
					</div>
					<blockquote className="mt-4 border-[#83acf1] border-l-2 pl-3">
						{de
							? "„Wir starten am 21. Mai.“"
							: "“Confirmed. We launch May 21.”"}
						<p className="text-[#525e6f]">Jules · Slack · #launch</p>
					</blockquote>
				</div>
			</div>
			<figcaption className="mt-4 text-center text-muted-foreground">
				{de
					? "Vellkeep · Vom Projekttermin zurück zur Zusage im Chat"
					: "Vellkeep · Trace a project date back to the original message"}
			</figcaption>
		</figure>
	);
}

export function Founder({ locale }: { locale: Language }) {
	const de = locale === "de";
	return (
		<section
			aria-labelledby="founder-name"
			className="border-grid-line-strong border-t py-12 md:py-16"
			id="founder"
		>
			<div className="mx-auto grid max-w-[930px] grid-cols-[auto_1fr] items-center gap-x-5 gap-y-6 md:grid-cols-[minmax(210px,30%)_1fr] md:gap-x-14 md:gap-y-4">
				<Image
					alt="Sebastian Kehle"
					className="size-[clamp(72px,23vw,120px)] rounded-[14px] object-cover md:row-span-3 md:aspect-square md:h-auto md:w-full md:rounded-[20px]"
					height={1024}
					sizes="(max-width:767px) 25vw,280px"
					src="/images/founder.jpeg"
					width={1024}
				/>
				<div className="md:self-end">
					<H2 className="text-balance tracking-tight" id="founder-name">
						Sebastian Kehle
					</H2>
					<p className="mt-1 text-base text-muted-foreground">
						{de ? "Design & Entwicklung" : "Design & Engineering"}
					</p>
				</div>
				<div className="col-span-2 max-w-[52ch] space-y-3 text-pretty text-base text-foreground/80 leading-relaxed md:col-span-1 md:text-lg">
					<p>
						{de
							? "Seit 2016 führe ich webvise. Ich arbeite direkt mit Ihrem Team, entwerfe die Oberfläche und schreibe den Code."
							: "I’ve run webvise since 2016. I work directly with your team, design the interface and write the code."}
					</p>
					<p>
						{de
							? "Während der Umsetzung erhalten Sie jede Woche eine Vorschau. Wenn Ihr Team eine Änderung braucht, besprechen Sie sie direkt mit mir."
							: "Each week I send you a working preview. Your team can try it and discuss changes directly with me."}
					</p>
				</div>
				<Image
					alt="OpenAI Select Partner"
					className="col-span-2 h-auto w-[138px] md:col-span-1 md:self-start"
					height={177}
					src="/images/openai-select-partner.svg"
					unoptimized
					width={375}
				/>
			</div>
		</section>
	);
}
