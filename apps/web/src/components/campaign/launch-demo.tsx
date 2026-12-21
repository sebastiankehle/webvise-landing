import {
	Check,
	ClipboardList,
	Clock3,
	Mail,
	PackageCheck,
	Search,
} from "lucide-react";
import Image from "next/image";
import { OrderDocument } from "@/components/marketing/order-document";
import type { Language, Offer } from "./campaign";
import styles from "./demo.module.css";

interface VisualProps {
	locale: Language;
	targeted: boolean;
}

function Websites({ locale, targeted }: VisualProps) {
	const de = locale === "de";
	const image = (
		<Image
			alt="Märkische Projekt Bau"
			height={1464}
			loading="eager"
			sizes="(max-width: 580px) 84vw, 458px"
			src={
				de
					? "/images/case-studies/mp-bau-construction/site-hero.webp"
					: "/images/campaign/site-hero-en.webp"
			}
			width={2880}
		/>
	);
	if (targeted) {
		return (
			<>
				<div className={styles.browser}>
					<div aria-hidden="true" className={styles.chrome}>
						<i />
						<i />
						<i />
					</div>
					{image}
				</div>
				<div className={styles.search}>
					<Search aria-hidden strokeWidth={1.8} />
					{de ? "Bauunternehmen bei Berlin" : "Home builders near Berlin"}
				</div>
				<div className={styles.enquiry}>
					<span>
						<Mail aria-hidden />
					</span>
					<div>
						{de ? "Projektanfrage" : "Project enquiry"}
						<div>{de ? "Neubau in Wildau" : "New home in Wildau"}</div>
					</div>
				</div>
			</>
		);
	}
	return (
		<>
			<div>
				<Image
					alt="screencurve"
					height={1440}
					loading="eager"
					sizes="(max-width: 580px) 44vw, 242px"
					src={
						de
							? "/images/case-studies/screencurve/landing-de.webp"
							: "/images/case-studies/screencurve/landing.webp"
					}
					width={2880}
				/>
			</div>
			<div>{image}</div>
			<div>
				<Image
					alt="Kernspan"
					height={1800}
					loading="eager"
					sizes="(max-width: 580px) 44vw, 242px"
					src="/images/case-studies/kernspan/hero-v2.webp"
					width={2880}
				/>
			</div>
		</>
	);
}

function Software({ locale }: { locale: Language }) {
	const de = locale === "de";
	const day = de ? "21. Mai" : "21 May";
	return (
		<>
			<div className={styles.order}>
				<div>
					<Mail aria-hidden />
					{de ? "Auftrag 418" : "Order 418"}
				</div>
				<span>
					{de
						? "Bitte erst am 21. Mai liefern."
						: "Please move delivery to 21 May."}
				</span>
			</div>
			<div className={styles.entry}>
				<span>
					<ClipboardList aria-hidden />
					{de ? "Vertrieb" : "Sales"}
				</span>
				<strong>
					<Check aria-hidden />
					{day}
				</strong>
			</div>
			<div className={styles.entry}>
				<span>
					<PackageCheck aria-hidden />
					{de ? "Packliste" : "Packing list"}
				</span>
				<strong>
					<Check aria-hidden />
					{day}
				</strong>
			</div>
		</>
	);
}
function Office({ locale, targeted }: VisualProps) {
	const de = locale === "de";
	const image = (
		<Image
			alt={
				de
					? "KI verknüpft Slack und Gmail mit Claude und ChatGPT"
					: "AI connects Slack and Gmail with Claude and ChatGPT"
			}
			height={840}
			loading="eager"
			sizes="(max-width: 580px) 74vw, 398px"
			src="/images/campaign/memory.webp"
			width={1200}
		/>
	);
	if (targeted) {
		return (
			<>
				<div className={styles.knot}>{image}</div>
				<div className={styles.messages}>
					<span>{de ? "Start am 21. Mai?" : "Move to 21 May?"}</span>
					<span>
						{de ? "Freigegeben." : "Approved."}
						<Check aria-hidden />
					</span>
				</div>
				<div className={styles.meeting}>
					<Image
						alt=""
						height={32}
						src="/images/campaign/google-calendar.svg"
						unoptimized
						width={32}
					/>
					{de ? "21. Mai · Projektstart" : "21 May · Project launch"}
				</div>
			</>
		);
	}
	return (
		<>
			<div className={styles.inbox}>
				<div>
					<Image
						alt=""
						height={28}
						src="/images/campaign/microsoft-excel.svg"
						unoptimized
						width={28}
					/>
					{de ? "Auftragsliste" : "Order list"}
				</div>
				<span>
					<Check aria-hidden />
					{de ? "120 Stück" : "120 units"}
				</span>
			</div>
			<div className="aspect-[10/7]">
				<OrderDocument de={de} />
			</div>
			<div className={styles.calendar}>
				<div className={styles.month}>
					<div className={styles.date}>
						<Image
							alt=""
							height={32}
							src="/images/campaign/google-calendar.svg"
							unoptimized
							width={32}
						/>
						{de ? "Mai" : "May"}
					</div>
					<div className={styles.week}>
						{[18, 19, 20, 21, 22, 23, 24].map((day) => (
							<span key={day}>{day}</span>
						))}
					</div>
					<div className={styles.event}>
						<Clock3 aria-hidden />
						{de ? "Prüfen" : "Review"}
					</div>
				</div>
			</div>
		</>
	);
}

export function CampaignCollage({
	locale,
	offer,
	targeted,
}: VisualProps & { offer: Offer }) {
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
			className={
				offer === "operate" || targeted ? styles.scene : styles.collage
			}
			data-offer={offer}
		>
			{offer === "launch" && <Websites locale={locale} targeted={targeted} />}
			{offer === "operate" && <Software locale={locale} />}
			{offer === "automate" && <Office locale={locale} targeted={targeted} />}
		</figure>
	);
}
