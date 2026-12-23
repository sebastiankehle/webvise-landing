import {
	CalendarDays,
	Check,
	ClipboardList,
	FileCheck2,
	FileText,
	Keyboard,
	Mail,
	MapPin,
	PackageCheck,
	Search,
	TriangleAlert,
} from "lucide-react";
import Image from "next/image";
import { useId } from "react";
import { H2 } from "@/components/ui/typography";
import { gridSize } from "@/lib/grid-size";
import type { Language, Offer } from "./campaign";
import styles from "./chart.module.css";

interface ChartProps {
	calendar: boolean;
	locale: Language;
	offer: Offer;
}

export function HeadlineGraphic({ offer }: Pick<ChartProps, "offer">) {
	const gradient = useId();
	const line = "M2 32C9 31 11 26 17 27S25 24 30 21S38 23 44 17S51 10 62 6";
	if (offer === "launch") {
		return (
			<svg
				aria-hidden="true"
				className={`${styles.mark} ${styles.growth}`}
				fill="none"
				viewBox="0 0 68 40"
			>
				<defs>
					<linearGradient id={gradient} x2="0" y2="1">
						<stop stopColor="currentColor" stopOpacity=".33" />
						<stop offset="1" stopColor="currentColor" stopOpacity="0" />
					</linearGradient>
				</defs>
				<path d={`${line}V40H2Z`} fill={`url(#${gradient})`} />
				<path
					d={line}
					stroke="currentColor"
					strokeLinecap="round"
					strokeWidth="2.25"
				/>
				<circle cx="62" cy="6" fill="currentColor" r="3" />
			</svg>
		);
	}
	return (
		<svg
			aria-hidden="true"
			className={styles.mark}
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="3"
			viewBox="0 0 68 40"
		>
			{offer === "operate" ? (
				<>
					<path
						d="M5 5H17C32 5 27 20 42 20H61M5 35H17C32 35 27 20 42 20"
						opacity=".66"
					/>
					<path d="M5 20H61" />
					{[5, 20, 35].map((y) => (
						<circle cx="5" cy={y} fill="currentColor" key={y} r="3" />
					))}
					<circle cx="60" cy="20" fill="currentColor" r="6" />
				</>
			) : (
				<>
					<path d="M6 29H18C34 29 22 11 38 11H57" />
					<circle cx="7" cy="29" fill="var(--background)" r="5" />
					<circle cx="55" cy="11" fill="currentColor" r="9" />
					<path
						d="m51 11 3 3 5-6"
						stroke="var(--background)"
						strokeLinejoin="round"
						strokeWidth="2.6"
					/>
				</>
			)}
		</svg>
	);
}

function LocalSearch({ locale }: { locale: Language }) {
	const de = locale === "de";
	return (
		<>
			<figcaption className={styles.caption}>
				<span>
					<MapPin aria-hidden size={17} />
					Märkische Projekt Bau
				</span>
				<span>Wildau</span>
			</figcaption>
			<div className={styles.site}>
				<Image
					alt={
						de
							? "Firmenvorstellung auf der Website von Märkische Projekt Bau"
							: "Company introduction on the Märkische Projekt Bau website"
					}
					height={1252}
					sizes={`(max-width: 700px) 86vw, ${gridSize(600)}`}
					src={`/images/home/services/mpb-office-${locale}-v2.jpg`}
					width={2460}
				/>
			</div>
			<div className={styles.finding}>
				<Search aria-hidden size={20} />
				<div>
					{de
						? "Erste Google-Seite für lokale Suchen in Wildau und Zeuthen"
						: "First page of Google for local searches in Wildau and Zeuthen"}
					<span>{de ? "Stand August 2026" : "August 2026"}</span>
				</div>
			</div>
		</>
	);
}

function Handoff({ de, calendar }: { de: boolean; calendar: boolean }) {
	const meeting = de
		? [
				"Projektstart",
				"Projektleitung",
				"Teamkalender",
				"Nach Freigabe",
				"Termin bestätigt und eingetragen",
			]
		: [
				"Project launch",
				"Project lead",
				"Team calendar",
				"After approval",
				"Date confirmed and added",
			];
	const order = de
		? [
				"Auftrag 418",
				"Auftrag",
				"Packliste",
				"Liefertermin",
				"Keine zweite Liste im Lager",
			]
		: [
				"Order 418",
				"Order",
				"Packing list",
				"Delivery date",
				"No second list to update",
			];
	const [subject, from, to, change, summary] = calendar ? meeting : order;
	const end = de ? "21. Mai" : "21 May";
	return (
		<>
			<figcaption className={styles.caption}>
				<span>
					<CalendarDays aria-hidden size={17} />
					{subject}
				</span>
				<span>{change}</span>
			</figcaption>
			<div className={styles.dateChange}>
				<del>{de ? "14. Mai" : "14 May"}</del>
				<svg
					aria-hidden="true"
					fill="none"
					height="18"
					stroke="currentColor"
					strokeWidth="1.8"
					viewBox="0 0 42 18"
					width="36"
				>
					<path d="M1 9h38m-8-7 8 7-8 7" />
				</svg>
				<span>{end}</span>
			</div>
			<svg
				aria-hidden="true"
				className={styles.fork}
				fill="none"
				preserveAspectRatio="none"
				stroke="currentColor"
				strokeWidth="1.6"
				viewBox="0 0 400 52"
			>
				<path
					d="M200 0v9q0 14-14 14h-77q-12 0-12 13v16M200 0v9q0 14 14 14h77q12 0 12 13v16"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
			<dl className={styles.numbers}>
				{[from, to].map((label, i) => {
					const Icon = i === 0 ? ClipboardList : PackageCheck;
					return (
						<div key={label}>
							<dt>
								{calendar ? <CalendarDays aria-hidden /> : <Icon aria-hidden />}
								{label}
							</dt>
							<dd>{end}</dd>
						</div>
					);
				})}
			</dl>
			<div className={styles.sync}>
				<Check aria-hidden size={17} />
				{summary}
			</div>
		</>
	);
}

function ReviewOrder({ de }: { de: boolean }) {
	return (
		<>
			<figcaption className={styles.caption}>
				<span>
					<FileText aria-hidden size={17} />
					{de ? "Bestellung 418" : "Order 418"}
				</span>
				<span>{de ? "Eingang" : "Inbox"}</span>
			</figcaption>
			<div className={styles.passed}>
				<Check aria-hidden size={18} />
				{de ? "Menge bestätigt" : "Quantity confirmed"}
				<span>{de ? "120 Stück" : "120 units"}</span>
			</div>
			<div className={styles.conflict}>
				<div>
					<FileText aria-hidden size={17} />
					{de ? "Liefertermin im PDF" : "Delivery date in PDF"}
					<mark>{de ? "21. Mai" : "21 May"}</mark>
				</div>
				<div>
					<Mail aria-hidden size={17} />
					{de ? "Termin in der E-Mail" : "Date in email"}
					<mark>{de ? "22. Mai" : "22 May"}</mark>
				</div>
			</div>
			<div className={styles.hold}>
				<TriangleAlert aria-hidden size={17} />
				{de
					? "Liefertermin wartet auf Freigabe"
					: "Delivery date awaiting approval"}
			</div>
		</>
	);
}
export function ImportTime({ de }: { de: boolean }) {
	return (
		<figure className={styles.chart} data-service="automate">
			<figcaption className={styles.caption}>
				<span>
					<FileText aria-hidden size={17} />
					{de ? "PDF-Import" : "PDF import"}
				</span>
				<span>{de ? "30 bis 40 Seiten" : "30 to 40 pages"}</span>
			</figcaption>
			<dl className={styles.numbers}>
				<div>
					<dt>
						<Keyboard aria-hidden />
						{de ? "Abtippen" : "Typing"}
					</dt>
					<dd>{de ? "ca. 5 Std." : "~5 hours"}</dd>
				</div>
				<div>
					<dt>
						<FileCheck2 aria-hidden />
						{de ? "KI-Import" : "AI import"}
					</dt>
					<dd>{de ? "< 5 Min." : "< 5 min"}</dd>
				</div>
			</dl>
			<div aria-hidden className={styles.duration}>
				<div className={styles.manual} />
				<div className={styles.imported} />
				<div className={styles.ticks}>
					{[0, 1, 2, 3, 4, 5].map((hour) => (
						<span key={hour}>
							{hour}
							{de ? " h" : "h"}
						</span>
					))}
				</div>
			</div>
			<div className={styles.result}>
				<span className={styles.app}>
					<FileCheck2 aria-hidden />
				</span>
				<span>
					{de
						? "Ein Architekt prüft danach jede Position. Die Prüfzeit ist im Vergleich nicht enthalten."
						: "An architect then checks each item. The times above exclude that review."}
				</span>
			</div>
		</figure>
	);
}

export function CampaignChart({ offer, locale, calendar }: ChartProps) {
	const de = locale === "de";
	const [title, copy] = {
		launch: de
			? [
					"Arbeiten Sie auch in meiner Region?",
					"Bleibt diese Frage offen, suchen Interessenten weiter. Für Märkische Projekt Bau habe ich eigene Seiten für die Orte entwickelt, in denen das Unternehmen baut.",
				]
			: [
					"Do you work in my area?",
					"If the website leaves that question open, buyers may look elsewhere. I built local pages for Märkische Projekt Bau that show which services the company offers in each town.",
				],
		operate: de
			? [
					"Der Vertrieb weiß es schon. Und das Lager?",
					"Der Kunde verschiebt die Lieferung um eine Woche. Steht auf der Packliste noch das alte Datum, geht die Ware zu früh raus. Ich verbinde die Systeme so, dass sich die Packliste mit dem Auftrag ändert.",
				]
			: [
					"Sales knows. Does the warehouse?",
					"A customer asks for delivery a week later. If the packing list still shows the old date, the order may ship early. I connect the two systems so updating the order also updates the packing list.",
				],
		automate: de
			? [
					"Welcher Liefertermin stimmt?",
					"In der Bestellung steht der 21. Mai, in der E-Mail der 22. Mai. Ich richte den Import so ein, dass Ihr Team beide Angaben am Original vergleichen kann. Der Termin bleibt offen, bis jemand ihn bestätigt.",
				]
			: [
					"What if the dates disagree?",
					"The order says 21 May. The email says 22 May. I set up the import to show both sources side by side. The date stays blank until someone on your team confirms it.",
				],
		calendar: de
			? [
					"Wer bestätigt den neuen Termin?",
					"Im Chat verschiebt sich der Projektstart. Die KI findet den Kalendereintrag und legt die Änderung der Projektleitung vor. Erst nach der Bestätigung ändert sich das Datum im Kalender.",
				]
			: [
					"Who approves the new date?",
					"The team agrees on a new start date in chat. AI finds the calendar entry and sends the change to the project lead. The date only changes once the lead approves it.",
				],
	}[calendar ? "calendar" : offer];
	return (
		<section
			aria-labelledby="outcome-title"
			className={styles.section}
			id="outcome"
		>
			<div>
				<H2 className="text-balance tracking-[-.035em]" id="outcome-title">
					{title}
				</H2>
				<p className="mt-4 max-w-[48ch] text-pretty text-base text-foreground/75 leading-relaxed md:text-lg">
					{copy}
				</p>
			</div>
			<figure className={styles.chart} data-service={offer}>
				{offer === "launch" && <LocalSearch locale={locale} />}
				{(offer === "operate" || calendar) && (
					<Handoff calendar={calendar} de={de} />
				)}
				{offer === "automate" && !calendar && <ReviewOrder de={de} />}
			</figure>
		</section>
	);
}
