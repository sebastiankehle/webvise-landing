import {
	CalendarDays,
	Check,
	ClipboardList,
	Mail,
	PackageCheck,
	ScanLine,
	Search,
} from "lucide-react";
import Image from "next/image";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";
import type { Language, Offer } from "./campaign";
import styles from "./hero-art.module.css";

interface ArtProps {
	locale: Language;
	targeted: boolean;
}

function Bar() {
	return (
		<div aria-hidden="true" className={styles.bar}>
			<i />
			<i />
			<i />
		</div>
	);
}

function Websites({ locale, targeted }: ArtProps) {
	const de = locale === "de";
	const main = (
		<div className={cn(styles.window, styles.main)}>
			<Bar />
			<Image
				alt="Märkische Projekt Bau"
				height={1464}
				loading="eager"
				quality={90}
				sizes={`(max-width: 767px) 84vw, ${gridSize(760)}`}
				src={`/images/case-studies/mp-bau-construction/site-hero-${locale}-v3.webp`}
				width={2880}
			/>
		</div>
	);
	if (targeted) {
		return (
			<>
				{main}
				<div className={styles.search}>
					<Search aria-hidden strokeWidth={1.8} />
					{de ? "Bauunternehmen bei Berlin" : "Home builders near Berlin"}
				</div>
				<div className={styles.enquiry}>
					<span>
						<Mail aria-hidden />
					</span>
					<p>
						{de ? "Projektanfrage" : "Project enquiry"}
						<small>{de ? "Neubau in Wildau" : "New home in Wildau"}</small>
					</p>
				</div>
			</>
		);
	}
	return (
		<>
			<div className={cn(styles.window, styles.back)}>
				<Bar />
				<Image
					alt="screencurve"
					height={1440}
					loading="eager"
					sizes={`(max-width: 767px) 60vw, ${gridSize(620)}`}
					src={
						de
							? "/images/case-studies/screencurve/landing-de.webp"
							: "/images/case-studies/screencurve/landing.webp"
					}
					width={2880}
				/>
			</div>
			{main}
			<div className={cn(styles.window, styles.front)}>
				<Bar />
				<Image
					alt="Kernspan"
					height={1800}
					loading="eager"
					sizes={`(max-width: 767px) 50vw, ${gridSize(480)}`}
					src="/images/case-studies/kernspan/hero-v2.webp"
					width={2880}
				/>
			</div>
		</>
	);
}

const WEEKS = [
	[3, 4, 5, 6, 7, 8, 9],
	[10, 11, 12, 13, 14, 15, 16],
	[17, 18, 19, 20, 21, 22, 23],
	[24, 25, 26, 27, 28, 29, 30],
	[31, 1, 2, 3, 4, 5, 6],
];
const CELL = 24;

/** A month on the wall. The delivery moves down one row: a week later. */
function Month() {
	return (
		<svg
			aria-hidden="true"
			className={styles.wall}
			fill="none"
			preserveAspectRatio="xMidYMid slice"
			viewBox="0 0 120 120"
		>
			<g transform="translate(-14 -14)">
				{WEEKS.map((week, row) =>
					week.map((day, column) => (
						<g
							key={day}
							transform={`translate(${column * CELL} ${row * CELL})`}
						>
							<rect
								height={CELL - 1.2}
								rx="2.4"
								stroke="#b9f3c9"
								strokeOpacity=".16"
								strokeWidth=".3"
								width={CELL - 1.2}
							/>
							<text fill="#ccf6db" fillOpacity=".5" x="2.6" y="6.4">
								{day}
							</text>
						</g>
					))
				)}
				<g transform={`translate(${4 * CELL} ${2 * CELL})`}>
					<g className={styles.moved}>
						<rect
							fill="#b6fa65"
							height={CELL - 1.2}
							rx="2.4"
							width={CELL - 1.2}
						/>
						<text fill="#082924" fontSize="5" x="2.6" y="19.6">
							418
						</text>
					</g>
					<text fill="#082924" x="2.6" y="6.4">
						21
					</text>
				</g>
			</g>
		</svg>
	);
}

function Software({ locale }: { locale: Language }) {
	const de = locale === "de";
	const before = de ? "14. Mai" : "14 May";
	const after = de ? "21. Mai" : "21 May";
	return (
		<>
			<Month />
			<div className={styles.order}>
				<p>
					<Mail aria-hidden />
					{de ? "Auftrag 418" : "Order 418"}
				</p>
				{de
					? "Bitte erst am 21. Mai liefern."
					: "Please move delivery to 21 May."}
			</div>
			<div className={cn(styles.entry, styles.sales)}>
				<p>
					<ClipboardList aria-hidden />
					{de ? "Vertrieb" : "Sales"}
				</p>
				<strong data-before={before}>
					<span>{after}</span>
				</strong>
			</div>
			<div className={cn(styles.entry, styles.packing)}>
				<p>
					<PackageCheck aria-hidden />
					{de ? "Packliste" : "Packing list"}
				</p>
				<strong data-before={before}>
					<span>{after}</span>
				</strong>
			</div>
		</>
	);
}

function Documents({ locale }: { locale: Language }) {
	const de = locale === "de";
	return (
		<>
			<div className={cn(styles.field, styles.quantity)}>
				<Image
					alt=""
					height={28}
					src="/images/campaign/microsoft-excel.svg"
					unoptimized
					width={28}
				/>
				<p>
					<small>{de ? "Auftragsliste" : "Order list"}</small>
					{de ? "120 Stück" : "120 units"}
				</p>
				<Check aria-hidden className={styles.done} />
			</div>
			<div className={styles.file}>
				<svg
					aria-hidden="true"
					className={styles.folder}
					fill="none"
					viewBox="0 0 200 110"
				>
					<path
						d="M8 20C8 13 13 8 20 8H62C67 8 70 10 73 14L79 22H180C187 22 192 27 192 34V104H8Z"
						fill="#a897e4"
					/>
				</svg>
				<div className={styles.sheet}>
					<b>PDF</b>
					<div>{de ? "Bestellung 418" : "Order 418"}</div>
					<i />
					<i />
					<p>
						{de ? "Menge" : "Quantity"}
						<span>{de ? "120 Stück" : "120 units"}</span>
					</p>
					<p>
						{de ? "Liefertermin" : "Delivery date"}
						<span>{de ? "21. Mai" : "21 May"}</span>
					</p>
					<i />
					<i />
				</div>
				<svg
					aria-hidden="true"
					className={styles.pocket}
					fill="none"
					viewBox="0 0 200 110"
				>
					<path
						d="M2 54C1 46 6 41 14 41H186C194 41 199 46 198 54L192 110H8Z"
						fill="#664dc1"
					/>
					<path
						d="M14 41H186C192 41 196 44 197.500 48"
						stroke="#8a73dc"
						strokeWidth=".8"
					/>
				</svg>
			</div>
			<div className={cn(styles.field, styles.date)}>
				<Image
					alt=""
					height={32}
					src="/images/campaign/google-calendar.svg"
					unoptimized
					width={32}
				/>
				<p>
					<small>{de ? "21. Mai" : "21 May"}</small>
					{de ? "Prüfen" : "Review"}
				</p>
				<ScanLine aria-hidden className={styles.check} />
			</div>
		</>
	);
}

function Calendar({ locale }: { locale: Language }) {
	const de = locale === "de";
	return (
		<>
			<div className={styles.memory}>
				<Image
					alt={
						de
							? "KI verknüpft Slack und Gmail mit Claude und ChatGPT"
							: "AI connects Slack and Gmail with Claude and ChatGPT"
					}
					height={840}
					loading="eager"
					quality={90}
					sizes="(max-width: 767px) 100vw, 1000px"
					src="/images/campaign/memory.webp"
					width={1200}
				/>
			</div>
			<div className={styles.messages}>
				<span>{de ? "Start am 21. Mai?" : "Move to 21 May?"}</span>
				<span>
					{de ? "Freigegeben." : "Approved."}
					<Check aria-hidden />
				</span>
			</div>
			<div className={styles.meeting}>
				<CalendarDays aria-hidden />
				{de ? "21. Mai · Projektstart" : "21 May · Project launch"}
			</div>
		</>
	);
}

/** The picture of one offer. On its landing page it keeps the ground of the
 * ad, so the page opens where the click left off; `card` sets it in a column
 * of the services page. It plays its one move once. */
export function HeroArt({
	card,
	locale,
	offer,
	targeted = false,
}: {
	card?: boolean;
	locale: Language;
	offer: Offer;
	targeted?: boolean;
}) {
	const de = locale === "de";
	const label = {
		launch: de
			? "Webdesign · screencurve, Märkische Projekt Bau und Kernspan"
			: "Web design · screencurve, Märkische Projekt Bau and Kernspan",
		operate: de
			? "Auftrag 418. Neuer Liefertermin in Vertrieb und Packliste."
			: "Order 418 with the new date in sales and on the packing list",
		automate: de
			? "Bestellung aus einem PDF. Menge übernommen, Liefertermin zur Prüfung."
			: "Quantity extracted from a PDF order. Delivery date awaiting review.",
	}[offer];
	return (
		<figure
			aria-label={targeted && offer !== "operate" ? undefined : label}
			className={styles.art}
			data-card={card || undefined}
			data-offer={offer}
			data-targeted={targeted || undefined}
		>
			{offer === "launch" && <Websites locale={locale} targeted={targeted} />}
			{offer === "operate" && <Software locale={locale} />}
			{offer === "automate" &&
				(targeted ? (
					<Calendar locale={locale} />
				) : (
					<Documents locale={locale} />
				))}
		</figure>
	);
}
