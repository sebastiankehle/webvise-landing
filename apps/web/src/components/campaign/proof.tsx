import { Search } from "lucide-react";
import Image from "next/image";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { H2 } from "@/components/ui/typography";
import { versioned } from "@/data/asset-version";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";
import type { Language, Offer } from "./campaign";
import { ImportTime } from "./campaign-chart";

const POSITIONS = "/images/home/showcase/mpb-positions.webp";

interface Props {
	calendar: boolean;
	local: boolean;
	locale: Language;
	offer: Offer;
}
export function Evidence({ locale, local }: Pick<Props, "locale" | "local">) {
	const project = getCaseStudyBySlug("maerkische-projekt-bau", locale);
	const quote = project?.testimonial;
	if (!(project && quote)) {
		return null;
	}
	const de = locale === "de";
	return (
		<section
			className={
				local
					? "mb-12 lg:mb-20 [&_figure]:mx-auto [&_figure]:max-w-[48rem]"
					: "mb-12 grid gap-5 lg:mb-20 lg:grid-cols-2"
			}
			id="evidence"
		>
			<figure className="flex flex-col justify-center gap-5 rounded-2xl bg-card p-6 shadow-[0_0_0_1px_var(--grid-line-strong)] sm:p-8">
				<blockquote className="text-pretty text-lg leading-relaxed">
					{de ? "„" : "“"}
					{quote.quote}
					{de ? "“" : "”"}
				</blockquote>
				<QuoteAuthor author={quote.author} detail={quote.role} />
			</figure>
			{!local && (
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
			)}
		</section>
	);
}

function TeamSoftware({ de }: { de: boolean }) {
	const projects = [
		{
			title: de ? "Filmaufnahmen durchsuchen" : "Searching footage",
			brand: "screencurve",
			ground: "bg-[#e4dcfb]",
			width: 2544,
			height: 1294,
			src: versioned(
				`/images/case-studies/screencurve/ask-the-film-scene${de ? "-de" : ""}.webp`
			),
			alt: de
				? "Filmsuche mit Fundstelle und Zeitmarke"
				: "A search result with a frame and timecode",
			copy: de
				? "Statt den Film für jede Rückfrage neu zu durchsuchen, springen Redakteure aus der Antwort direkt zur richtigen Szene."
				: "Editors can jump from an answer to the exact scene without watching the entire film again.",
		},
		{
			title: de ? "Angebote kalkulieren" : "Preparing an estimate",
			brand: "Märkische Projekt Bau",
			ground: "bg-[#16273d]",
			width: 2176,
			height: 1012,
			src: POSITIONS,
			alt: de
				? "Positionen mit Menge und Einheit vor dem Export"
				: "Quantities and units before export",
			copy: de
				? "Die Kalkulatoren prüfen die Mengen im Portal. Die freigegebenen Positionen können sie direkt in ihre Kalkulationssoftware übernehmen."
				: "Estimators check quantities in the portal and transfer the line items to their existing software without entering them a second time.",
		},
	];
	return (
		<div
			className="border-grid-line-strong border-t py-10 md:py-14"
			id="examples"
		>
			<H2 className="text-balance tracking-[-.035em]">
				{de ? "Welche Arbeit im Alltag entfällt" : "Where teams save a step"}
			</H2>
			<div className="mt-7 grid gap-9 md:grid-cols-2 md:gap-5">
				{projects.map(
					({ title, brand, ground, src, width, height, alt, copy }) => (
						<figure key={brand}>
							<div
								className={cn(
									"relative aspect-[16/10] overflow-hidden rounded-[20px]",
									ground
								)}
							>
								<div className="absolute top-[12%] left-[9%] h-full w-[91%] overflow-hidden rounded-tl-xl bg-white shadow-[0_18px_40px_-12px_#0e121759]">
									<Image
										alt={alt}
										className="h-auto w-full"
										height={height}
										quality={90}
										sizes="(max-width:768px) 95vw,700px"
										src={src}
										width={width}
									/>
								</div>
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
					)
				)}
			</div>
		</div>
	);
}

function Estimate({ de }: { de: boolean }) {
	return (
		<div
			className="grid gap-8 border-grid-line-strong border-t py-12 md:gap-10 md:py-16"
			id="examples"
		>
			<div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-x-5">
				<div>
					<H2 className="max-w-[22ch] text-balance tracking-[-.035em]">
						{de
							? "Unter fünf Minuten für den PDF-Import"
							: "Importing a bill of quantities in under five minutes"}
					</H2>
					<p className="mt-4 max-w-[48ch] text-pretty text-foreground/80 leading-relaxed md:text-lg">
						{de
							? "Bei Märkische Projekt Bau tippte ein Architekt früher jede Position aus einem Leistungsverzeichnis ab. Ich habe ein Portal entwickelt, das die Daten aus dem PDF für die Kalkulation aufbereitet."
							: "An architect at Märkische Projekt Bau used to type out every line of a bill of quantities. I built a portal that reads the PDF and prepares the figures for their estimating software."}
					</p>
				</div>
				<ImportTime de={de} />
			</div>
			<figure className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-[#16273d] p-6 pb-0 text-white md:p-10 md:pb-0 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:p-14 lg:pr-0 lg:pb-0">
				<Image
					alt={
						de
							? "Erkannte Positionen mit Mengen und Einheiten in der Kalkulation"
							: "Extracted items with quantities and units in the estimating portal"
					}
					className="w-full rounded-t-xl bg-white object-cover object-left-top shadow-[0_18px_40px_-12px_#0e121780] lg:order-last lg:h-full lg:rounded-tr-none"
					height={1012}
					quality={90}
					sizes={`(max-width:1023px) 90vw,${gridSize(760)}`}
					src={POSITIONS}
					width={2176}
				/>
				<figcaption className="max-lg:order-first lg:self-center lg:pb-14">
					<p className="font-medium text-lg">
						{de
							? "Die geprüften Daten gehen in die Kalkulation"
							: "From review to estimate"}
					</p>
					<p className="mt-3 text-pretty text-base text-white/80 leading-relaxed">
						{de
							? "Er vergleicht Mengen und Einheiten mit dem Original. Danach öffnet er die geprüfte Liste als GAEB-Datei in seiner gewohnten Software."
							: "He checks the quantities and units against the source, then opens the list as a GAEB file in his usual estimating software."}
					</p>
				</figcaption>
			</figure>
		</div>
	);
}

export function Examples({ locale, offer, calendar, local }: Props) {
	const de = locale === "de";
	if (local) {
		return (
			<figure
				className="grid items-center gap-8 border-grid-line-strong border-t py-12 md:grid-cols-2 md:gap-x-10 md:py-16 lg:gap-x-5"
				id="examples"
			>
				<figcaption>
					<H2 className="text-balance tracking-[-.035em]">
						{de
							? "Von der Suche in Wildau zur Anfrage"
							: "From a search in Wildau to an enquiry"}
					</H2>
					<p className="mt-4 max-w-[48ch] text-pretty text-foreground/80 leading-relaxed md:text-lg">
						{de
							? "Auf der Seite für Wildau sehen Bauherren, wie nah der Firmensitz liegt und was Märkische Projekt Bau vor Ort baut. Ihr eigenes Vorhaben können sie gleich oben anfragen."
							: "I built a page for Märkische Projekt Bau in Wildau. People see how close the office is and what the company builds there. They can enquire about their own project right at the top."}
					</p>
				</figcaption>
				<div className="rounded-2xl bg-muted p-5 sm:p-8">
					<Image
						alt={
							de
								? "Website von Märkische Projekt Bau mit Anfrage und Entfernungskarte für Wildau"
								: "Märkische Projekt Bau website with the enquiry button and a map of distances around Wildau"
						}
						className="mx-auto w-full max-w-[480px] rounded-xl shadow-lg"
						height={2360}
						sizes="(max-width:480px) 80vw,480px"
						src={`/images/campaign/wildau-${locale}-v2.jpg`}
						width={1620}
					/>
				</div>
			</figure>
		);
	}
	if (offer === "launch") {
		return (
			<figure className="py-10 md:py-14" id="examples">
				<div className="grid grid-cols-[4.22fr_1fr] items-center gap-2 rounded-[20px] bg-[#0d1513] p-4 sm:gap-6 sm:p-10 md:rounded-[28px] lg:p-16">
					<Image
						alt="hyyve · Desktop"
						className="rounded-lg"
						height={1522}
						sizes={`(max-width:768px) 72vw,${gridSize(920)}`}
						src="/images/campaign/hyyve-desktop-v2.png"
						width={2760}
					/>
					<Image
						alt={de ? "hyyve · Mobil" : "hyyve · Mobile"}
						className="rounded-lg"
						height={1918}
						sizes={`(max-width:768px) 17vw,${gridSize(220)}`}
						src="/images/campaign/hyyve-mobile-v2.png"
						width={824}
					/>
				</div>
				<figcaption className="mt-4 text-center text-base text-muted-foreground">
					{de
						? "hyyve · Besucher sehen auf der Produktseite, wer im Unternehmen was sehen darf."
						: "hyyve · Visitors see on the product page who in a company may see what."}
				</figcaption>
			</figure>
		);
	}
	if (offer === "operate") {
		return <TeamSoftware de={de} />;
	}
	if (!calendar) {
		return <Estimate de={de} />;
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

export function Founder({ locale, offer, calendar }: Omit<Props, "local">) {
	const de = locale === "de";
	const personal = {
		launch: de
			? "Sie zeigen mir, wie Sie einem Kunden Ihre Arbeit erklären. Ich schreibe die Texte, gestalte die Seiten und programmiere die Website selbst."
			: "You show me how you explain your work to a customer. I write the copy, design the pages and build the website myself.",
		operate: de
			? "Ich gehe den Ablauf mit Ihrem Team am Arbeitsplatz durch. Danach entwerfe und programmiere ich die Software selbst und begleite die ersten Aufträge."
			: "I watch how your team works, design the screens with them and write the code. I work alongside them on the first orders.",
		calendar: de
			? "Ich richte die Verbindung zwischen Ihrem Chat und dem Kalender selbst ein. Gemeinsam testen wir, wer Änderungen bestätigen darf."
			: "I connect your chat and calendar myself. Together we test who can approve each change.",
		automate: de
			? "Ich gehe mit Ihrem Team die Belege durch, bei denen heute Rückfragen entstehen. Dann entwickle ich den Import und teste ihn mit den Menschen, die die Daten prüfen."
			: "I work through the documents that make your team stop and ask questions. Then I build the import and test it with the people who check the data.",
	}[calendar ? "calendar" : offer];
	return (
		<section
			aria-labelledby="founder-name"
			className="border-grid-line-strong border-t py-12 md:py-16"
			id="founder"
		>
			<div className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-6 md:grid-cols-2 md:gap-x-10 md:gap-y-5 lg:gap-x-5">
				<Image
					alt="Sebastian Kehle"
					className="size-[clamp(72px,23vw,120px)] rounded-[14px] object-cover md:row-span-3 md:aspect-square md:h-auto md:w-full md:max-w-[20rem] md:rounded-[24px]"
					height={1024}
					sizes="(max-width:767px) 25vw,320px"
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
					<p>{personal}</p>
					<p>
						{de
							? "Seit 2016 führe ich webvise. Sie arbeiten direkt mit mir und können jede Woche den aktuellen Stand prüfen."
							: "I’ve run webvise since 2016. You work directly with me and get a working preview every week."}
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
