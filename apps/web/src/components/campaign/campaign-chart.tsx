import {
	ArrowUpRight,
	CheckCheck,
	CircleDashed,
	FileCheck2,
	FileText,
	Globe,
	Inbox,
	Keyboard,
	Mail,
	Search,
} from "lucide-react";
import { useId } from "react";
import { H2 } from "@/components/ui/typography";
import type { Language, Offer } from "./campaign";
import styles from "./chart.module.css";

interface ChartProps {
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

// Worked examples. Visits are daily totals. Each order count covers one week.
const visits = [
	[
		1, 1, 1, 0, 1, 2, 2, 1, 1, 3, 4, 3, 9, 14, 8, 11, 15, 14, 10, 12, 13, 13,
		15, 18, 15, 17, 20, 18, 24, 22,
	],
	[
		0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 5, 7, 6, 9, 8, 7, 7, 8, 9, 10, 13, 12,
		14, 16, 13, 14, 18, 19,
	],
];
const orders = [
	[
		4, 5, 4, 8, 7, 9, 13, 12, 10, 19, 17, 14, 18, 16, 23, 26, 32, 28, 26, 31,
		34, 32, 39, 41, 38, 33, 40, 47, 44, 48,
	],
	[
		3, 4, 6, 5, 7, 8, 7, 10, 13, 12, 15, 16, 14, 18, 19, 24, 22, 25, 28, 26, 25,
		32, 31, 36, 35, 38, 36, 38, 42, 39,
	],
];

function total(values: number[]) {
	return values.reduce((sum, value) => sum + value, 0);
}

// A slope reversal must touch the given value, without overshooting it.
function curve(values: number[], max: number) {
	const step = 600 / (values.length - 1);
	const heights = values.map((value) => 200 - (188 * value) / max);
	const slopes = heights.map((height, i) => {
		const left = height - (heights[i - 1] ?? height);
		const right = (heights[i + 1] ?? height) - height;
		return left * right > 0 ? (2 * left * right) / (left + right) : 0;
	});
	let d = `M0 ${heights[0]}`;
	for (let i = 1; i < heights.length; i++) {
		const x = i * step;
		d += ` C${x - (2 * step) / 3} ${heights[i - 1] + slopes[i - 1] / 3}, ${x - step / 3} ${heights[i] - slopes[i] / 3}, ${x} ${heights[i]}`;
	}
	return d;
}

function Trend({ data, labels }: { data: number[][]; labels: string[] }) {
	const max = Math.max(...data.flat());

	return (
		<div aria-hidden className={styles.trend}>
			<svg
				aria-hidden="true"
				className={styles.lines}
				fill="none"
				preserveAspectRatio="none"
				viewBox="0 0 600 200"
			>
				<path
					d="M0 50H600 M0 100H600 M0 150H600 M0 200H600"
					stroke="var(--grid-line-strong)"
					vectorEffect="non-scaling-stroke"
				/>
				{data.map((values, i) => (
					<path
						d={curve(values, max)}
						key={i === 0 ? "primary" : "secondary"}
						stroke={i === 0 ? "var(--blue-line)" : "var(--purple-line)"}
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2.25}
						vectorEffect="non-scaling-stroke"
					/>
				))}
			</svg>
			<div className={styles.ticks}>
				{labels.map((label, i) => (
					<span
						key={label}
						style={{ left: `${([0, 9, 19, 29][i] * 100) / 29}%` }}
					>
						{label}
					</span>
				))}
			</div>
		</div>
	);
}

function chartData(offer: Exclude<Offer, "automate">, de: boolean) {
	if (offer === "launch") {
		const [first, second] = visits.map(total);
		const count = first + second;
		return {
			data: visits,
			first,
			second,
			title: de ? `Bei ${count} Besuchen` : `For ${count} visits`,
			names: de ? ["Suche", "Direkt"] : ["Search", "Direct"],
			timespan: de ? "30 Tage" : "30 days",
			labels: de
				? ["1.6.", "10.6.", "20.6.", "30.6."]
				: ["1 Jun", "10 Jun", "20 Jun", "30 Jun"],
			icons: [Globe, Search, ArrowUpRight, Mail],
			result: de
				? "Anfragen bei einer Quote von 3 %"
				: "Enquiries at a 3% rate",
			value: count * 0.03,
		};
	}
	const [first, second] = orders.map((values) => values.at(-1) ?? 0);
	return {
		data: orders,
		first,
		second,
		title: de ? "Aufträge dieser Woche" : "This week’s orders",
		names: de ? ["Eingegangen", "Erledigt"] : ["Received", "Completed"],
		timespan: de ? "KW 30" : "Week 30",
		labels: de
			? ["KW 1", "KW 10", "KW 20", "KW 30"]
			: ["Wk 1", "Wk 10", "Wk 20", "Wk 30"],
		icons: [Inbox, Inbox, CheckCheck, CircleDashed],
		result: de ? "Davon noch offen" : "Still open from this week",
		value: first - second,
	};
}

function ActivityChart({
	offer,
	locale,
}: {
	offer: Exclude<Offer, "automate">;
	locale: Language;
}) {
	const config = chartData(offer, locale === "de");
	const { first, second, data } = config;
	const [Trigger, Primary, Secondary, Result] = config.icons;

	return (
		<>
			<figcaption className={styles.caption}>
				<span>
					<Trigger aria-hidden size={17} />
					{config.title}
				</span>
				<span>{config.timespan}</span>
			</figcaption>
			<dl className={styles.numbers}>
				<div>
					<dt>
						<Primary aria-hidden />
						{config.names[0]}
					</dt>
					<dd>{first}</dd>
				</div>
				<div>
					<dt>
						<Secondary aria-hidden />
						{config.names[1]}
					</dt>
					<dd>{second}</dd>
				</div>
			</dl>
			<Trend data={data} labels={config.labels} />
			<div className={styles.result}>
				<span className={styles.app}>
					<Result aria-hidden />
				</span>
				<span>{config.result}</span>
				<strong>{config.value}</strong>
			</div>
		</>
	);
}

function ImportTime({ de }: { de: boolean }) {
	return (
		<>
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
						{de ? "Mit KI" : "With AI"}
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
						? "Ein Architekt prüft anschließend jede Position."
						: "An architect then checks every item."}
				</span>
			</div>
		</>
	);
}

export function CampaignChart({ offer, locale }: ChartProps) {
	const de = locale === "de";
	const [title, copy] = {
		launch: de
			? [
					"Wie viele Besuche werden zu Anfragen?",
					"Ich richte die Messung vom ersten Besuch bis zur Anfrage ein. So können Sie Suchzugriffe und direkte Besuche vergleichen. Bei 500 Besuchen und einer Anfragequote von 3 % wären das 15 Anfragen.",
				]
			: [
					"How many visits turn into enquiries?",
					"I set up tracking from the first visit to the enquiry so you can compare search traffic with direct visits. At a 3% enquiry rate, 500 visits would bring in 15 enquiries.",
				],
		operate: de
			? [
					"Was ist noch offen?",
					"Sind von 48 neuen Aufträgen 39 erledigt, bleiben neun zu prüfen. Ihr Team sieht zu jedem offenen Auftrag, wer ihn bearbeitet und wann die Lieferung fällig ist.",
				]
			: [
					"Which orders still need attention?",
					"If your team completes 39 of 48 new orders, nine still need attention. Open orders show who’s responsible and when delivery is due.",
				],
		automate: de
			? [
					"Vom PDF direkt in die Kalkulation.",
					"Für Märkische Projekt Bau habe ich ein Portal entwickelt, das Leistungsverzeichnisse aus PDF-Dateien für den Import in die Kalkulationssoftware aufbereitet.",
				]
			: [
					"From PDF to estimate.",
					"I built a portal for Märkische Projekt Bau that extracts each item from a PDF bill of quantities and prepares it for import into the company’s estimating software.",
				],
	}[offer];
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
				{offer === "automate" ? (
					<ImportTime de={de} />
				) : (
					<ActivityChart locale={locale} offer={offer} />
				)}
			</figure>
		</section>
	);
}
