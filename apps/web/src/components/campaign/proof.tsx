import { Search } from "lucide-react";
import Image from "next/image";
import { QuoteAuthor } from "@/components/marketing/quote-author";
import { H2 } from "@/components/ui/typography";
import { getCaseStudyBySlug } from "@/data/case-studies";
import type { Language, Offer } from "./campaign";
import { OperateArt } from "./operate-art";

interface Props {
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

export function Examples({ locale, offer }: Props) {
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
						? "hyyve · Die Produktseite auf Laptop und Smartphone"
						: "hyyve · The product page on desktop and mobile"}
				</figcaption>
			</figure>
		);
	}
	if (offer === "operate") {
		return (
			<div
				className="mx-auto grid max-w-[1000px] gap-8 py-10 text-base text-muted-foreground md:grid-cols-2 md:gap-6 md:py-14"
				id="examples"
			>
				<figure>
					<div className="relative flex aspect-[2] flex-col overflow-hidden rounded-xl bg-[#16191f] text-white">
						<div className="flex items-center gap-2 px-4 py-3 text-sm sm:text-base">
							<Search aria-hidden className="size-4" />
							{de
								? "Wo ist das Cabrio zu sehen?"
								: "Where does the convertible appear?"}
						</div>
						<div className="grid min-h-0 flex-1 grid-cols-2 gap-0.5">
							<Image
								alt={
									de
										? "Ein Cabrio auf der Landstraße"
										: "A convertible on a country road"
								}
								className="size-full object-cover"
								height={360}
								sizes="(max-width:768px) 45vw,245px"
								src="/images/case-studies/screencurve/car-spotter/00618.webp"
								width={720}
							/>
							<Image
								alt={
									de
										? "Dasselbe Auto auf einem Foto"
										: "The same car in a photo"
								}
								className="size-full object-cover"
								height={360}
								sizes="(max-width:768px) 45vw,245px"
								src="/images/case-studies/screencurve/car-spotter/00701.webp"
								width={720}
							/>
						</div>
					</div>
					<figcaption className="mt-4 text-center">
						{de
							? "screencurve · Szenensuche mit Zeitmarken"
							: "screencurve · Scene search with timecodes"}
					</figcaption>
				</figure>
				<figure>
					<div className="relative aspect-[2] overflow-hidden rounded-xl">
						<OperateArt locale={locale} />
					</div>
					<figcaption className="mt-4 text-center">
						{de
							? "Märkische Projekt Bau · Digitale Flächenermittlung"
							: "Märkische Projekt Bau · Floor area measurement"}
					</figcaption>
				</figure>
			</div>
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
						{de ? "Gründer von webvise" : "Founder of webvise"}
					</p>
				</div>
				<div className="col-span-2 max-w-[52ch] space-y-3 text-pretty text-base text-foreground/80 leading-relaxed md:col-span-1 md:text-lg">
					<p>
						{de
							? "Ich habe webvise 2016 als Designstudio gegründet. Heute entwerfe ich die Oberfläche, schreibe den Code und verbinde die Anwendung mit den Systemen meiner Kunden."
							: "I started webvise as a design studio in 2016. Today I design interfaces, write the code and connect the software to the systems my clients already use."}
					</p>
					<p>
						{de
							? "Im ersten Gespräch sprechen Sie mit mir. Während der Umsetzung bekommen Sie jede Woche einen Link zur aktuellen Version und können mir direkt Rückmeldung geben."
							: "I’m the person you’ll speak to on our first call. During development I send you a working preview every week so you can give me feedback directly."}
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
