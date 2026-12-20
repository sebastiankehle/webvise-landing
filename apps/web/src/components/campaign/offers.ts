import type { Language, Offer } from "./campaign";

interface Opening {
	consultation: string;
	detail: string;
	pitch: string;
	steps: readonly [string, string, string];
	title: string;
}
interface Campaign extends Opening {
	ad: Opening & {
		intro: string;
		close: string;
		process?: string;
		headings?: Campaign["headings"];
		cta?: string;
		benefit?: string;
	};
	benefit: string;
	close: string;
	cta: string;
	headings: readonly [string, string, string];
	intro: string;
	link: string;
	process: string;
	specialty: string;
	summary: string;
	terms: string;
}

const campaigns = {
	de: {
		launch: {
			title: "B2B-Websites für",
			detail: "mehr Anfragen.",
			pitch:
				"Ich entwickle Ihre Website so, dass Kunden zu jeder Leistung passende Projekte finden und direkt ein Angebot anfragen können.",
			consultation:
				"Im Erstgespräch sehen wir uns an, was Ihre Kunden vor einer Anfrage wissen wollen. Danach entwerfe ich eine Seite für eine Ihrer Leistungen.",
			ad: {
				title: "Webdesign für",
				detail: "mehr Anfragen.",
				pitch:
					"Ich entwickle Websites für die lokale Suche. Kunden sehen Projekte in ihrer Nähe und können direkt ein Angebot anfragen.",
				consultation:
					"Im Erstgespräch wählen wir eine Leistung und einen Ort. Danach zeige ich Ihnen im Entwurf, wie Kunden von der Suche zur Anfrage kommen.",
				steps: [
					"Ich prüfe, wonach Kunden in Ihrem Einzugsgebiet suchen und auf welcher Ihrer Seiten sie heute landen.",
					"Ich wähle mit Ihnen ein Projekt aus der Region aus und zeige, welche Leistung Sie dort erbracht haben.",
					"Ich baue die Anfrage in die Seite ein. Mit Ihrem Vertrieb prüfe ich, ob alle Angaben für den ersten Rückruf ankommen.",
				],
				intro:
					"Ich beginne mit den Fragen, die Ihr Vertrieb täglich beantwortet. So wissen Besucher schon vor dem ersten Anruf, ob Sie für ihr Vorhaben infrage kommen.",
				close: "Ihr erster Entwurf für die lokale Suche",
			},
			specialty: "Webdesign und SEO",
			link: "Website entwickeln lassen",
			summary:
				"Sebastian Kehle konzipiert und entwickelt Websites für den B2B-Vertrieb und betreut sie nach der Veröffentlichung.",
			process: "So entsteht Ihre Website",
			intro:
				"Welche Frage stellen Interessenten im ersten Anruf fast immer? Die Antwort gehört auf Ihre Website, direkt zu der Leistung, um die es geht.",
			headings: [
				"Die richtige Seite finden",
				"Ihre Arbeit beurteilen",
				"Ein Angebot anfragen",
			],
			steps: [
				"Ich gleiche die Begriffe aus Ihren Verkaufsgesprächen mit den Suchanfragen Ihrer Kunden ab. Daraus entsteht die Struktur der Website.",
				"Ich zeige bei jeder Leistung, was der Auftraggeber brauchte und wie Sie die Aufgabe gelöst haben. Sie prüfen meinen Entwurf vor der Entwicklung.",
				"Ich setze den Kontakt direkt unter das passende Projekt. Mit Ihrem Vertrieb teste ich, ob die Anfrage mit den nötigen Angaben ankommt.",
			],
			close: "Ein Entwurf für Ihre wichtigste Leistung",
			terms:
				"Gespräch und Entwurf sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Erstgespräch und Seitenentwurf kostenfrei.",
			cta: "Website besprechen",
		},
		operate: {
			title: "Individuelle Software",
			detail: "für Ihr Team.",
			pitch:
				"Ich verbinde Ihre Programme und entwickle die Ansichten, die Ihrem Team fehlen. So geben Sie Daten nur einmal ein.",
			consultation:
				"Im Erstgespräch zeigen Sie mir einen Arbeitsschritt, der heute Zeit kostet. Ich prüfe die Schnittstellen Ihrer Programme und skizziere die Ansicht, die Ihrem Team fehlt.",
			ad: {
				title: "Alle Aufträge",
				detail: "auf einen Blick.",
				pitch:
					"Ich entwickle individuelle Auftragssoftware. Ändert der Vertrieb den Liefertermin, stimmt auch die Packliste im Lager.",
				consultation:
					"Im Erstgespräch gehen wir einen Auftrag durch. Ich prüfe, welche Programme sich verbinden lassen, und skizziere die Ansicht für Ihr Team.",
				steps: [
					"Ihr Team zeigt mir, wie es einen Auftrag bearbeitet. Ich halte fest, wo heute jemand Daten in eine zweite Liste überträgt.",
					"Ich entwerfe die Auftragsansicht mit Ihrem Team. Vertrieb und Lager testen, wer einen Termin ändern darf und wo er erscheinen soll.",
					"Ich binde die Programme an und begleite die ersten Lieferungen. Wir testen auch, was bei einer Stornierung oder Teillieferung passiert.",
				],
				intro:
					"Ich prüfe zuerst, ob Ihre Programme Daten direkt austauschen können. Vielleicht fehlt nur die Verbindung zwischen Auftrag und Packliste.",
				close: "Ein Entwurf für Ihre Auftragsansicht",
				benefit: "Erstgespräch und Entwurf kostenfrei.",
				process: "Welche Ihrer Programme können bleiben?",
			},
			specialty: "Softwareentwicklung",
			link: "Software entwickeln lassen",
			summary:
				"Individuelle Unternehmenssoftware, Kundenportale und interne Anwendungen. Sebastian Kehle übernimmt die Entwicklung, die Anbindung Ihrer Systeme und die Einführung im Betrieb.",
			process: "Was Ihre Software schon kann",
			intro:
				"Ich prüfe mit den Menschen, die täglich damit arbeiten, wo Ihre Programme bereits Daten austauschen können. Manchmal reicht eine einzige Verbindung.",
			headings: [
				"Doppelte Arbeit finden",
				"Ansicht im Alltag testen",
				"Einführung im Team",
			],
			steps: [
				"Wir gehen einen echten Vorgang durch und markieren jede Stelle, an der jemand etwas abschreibt oder nachfragen muss.",
				"Ich entwerfe die fehlende Ansicht. Ihr Team probiert sie mit einem vertrauten Vorgang aus, bevor ich sie programmiere.",
				"Ich verbinde Ihre Systeme und begleite die ersten Vorgänge im Betrieb. So fallen auch fehlende Freigaben und Ausnahmen früh auf.",
			],
			close: "Ihr erster Softwareentwurf",
			terms:
				"Gespräch und erster Entwurf sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Erstgespräch und erster Entwurf kostenfrei.",
			cta: "Software besprechen",
		},
		automate: {
			title: "Daten aus PDFs.",
			detail: "Ohne Abtippen.",
			pitch:
				"Ich verbinde Ihr Postfach mit Ihrer Software. KI liest Bestellungen aus PDFs. Unklare Angaben prüft Ihr Team direkt am Original.",
			consultation:
				"Im Erstgespräch genügt eine Beschreibung, ganz ohne Kundendaten. Ich zeige Ihnen, welche Angaben die KI übernehmen kann und was Ihr Team prüft.",
			ad: {
				title: "Projekttermine",
				intro:
					"Eine Terminänderung im Chat soll beim richtigen Projekt landen. Sie legen fest, wer die Änderung bestätigt und welcher Kalender für das Team gilt.",
				close: "Ihr Plan für die Terminfreigabe",
				detail: "aktuell halten.",
				pitch:
					"Ich verbinde Teamchat und Kalender. Die KI erkennt Terminänderungen und trägt sie nach Ihrer Freigabe ein.",
				consultation:
					"Im Erstgespräch klären wir, wo Ihr Team Termine abstimmt. Ich zeige Ihnen, wie eine Änderung nach Ihrer Freigabe in den Kalender gelangt.",
				steps: [
					"Wir klären, wo Ihr Team Termine vereinbart und welcher Kalender für die Projektplanung verbindlich ist.",
					"Ich richte die Zuordnung zwischen Nachrichten, Projekten und Kalendereinträgen ein. Die KI bereitet jede Änderung zur Freigabe vor.",
					"Wir testen auch Absagen und widersprüchliche Nachrichten. Nur freigegebene Änderungen gelangen in den Kalender.",
				],
				process: "Vom Chat in den Projektkalender",
				cta: "Kalender besprechen",
				headings: ["Quelle festlegen", "Kalender verbinden", "Freigabe testen"],
			},
			specialty: "KI-Integration",
			link: "Prozesse automatisieren",
			summary:
				"KI für die Abläufe in Ihrem Unternehmen. Sebastian Kehle verbindet Ihre bestehenden Systeme und legt mit Ihrem Team fest, welche Entscheidungen eine Freigabe erfordern.",
			process: "Vom Postfach in Ihre Auftragssoftware",
			intro:
				"Sie bestimmen, welche Angaben direkt ins System dürfen und wann ein Mitarbeiter den Eintrag bestätigen muss.",
			headings: [
				"Felder festlegen",
				"Postfach verbinden",
				"Import mit Ausnahmen testen",
			],
			steps: [
				"Wir legen fest, welche Angaben aus der Bestellung Ihr Team braucht und welche Daten die KI verarbeiten darf.",
				"Ich richte den Import in Ihre bestehende Software ein. Bestellnummer, Menge und Liefertermin landen in den zugehörigen Feldern.",
				"Ich teste mit Ihrem Team schlechte Scans, fehlende Seiten und doppelte Bestellungen. Erst dann schalten wir den Import im Betrieb frei.",
			],
			close: "Ihr Ablaufplan für den PDF-Import",
			terms:
				"Gespräch und erster Ablaufplan sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Erstgespräch und Ablaufplan kostenfrei.",
			cta: "PDF-Import besprechen",
		},
	},
	en: {
		launch: {
			title: "B2B websites for",
			detail: "more enquiries.",
			pitch:
				"I build B2B websites that show buyers how you’ve handled work like theirs. They can ask for a quote right next to the project.",
			consultation:
				"On our first call, we’ll look at what buyers ask before they request a quote. I’ll use those questions to design a page for one of your services.",
			ad: {
				title: "Web design for",
				detail: "more enquiries.",
				pitch:
					"I build websites for local search. Buyers can see projects you’ve completed nearby and ask for a quote right on the page.",
				consultation:
					"On our first call, we’ll pick one service and one location. I’ll review how buyers find you there and design a page with local projects and a way to ask for a quote.",
				steps: [
					"I check what people search for in your area and where they land on your website today.",
					"We pick a project nearby. I show which part of the work you handled and how the finished building turned out.",
					"I build the enquiry into the page. We check that your sales team receives everything it needs to follow up.",
				],
				intro:
					"I start with the questions your sales team answers every day. Buyers can then tell whether you can help before they call.",
				close: "A first design for the area you serve",
			},
			specialty: "Web design and SEO",
			link: "Web design and development",
			summary:
				"Web design and development for B2B companies. Sebastian Kehle handles content, search visibility and enquiry tracking alongside the design and build.",
			process: "How I build your site",
			intro:
				"What do prospects always ask your sales team on the first call? That answer belongs on the page where they first read about the service.",
			headings: [
				"Find the right service",
				"See relevant work",
				"Ask for a quote",
			],
			steps: [
				"I compare the words your customers use on sales calls with the terms they search for. That tells me how to organise your site.",
				"I show the problem a client brought you and how you solved it. You review the page design before I build it.",
				"I put the enquiry next to the work. We check that your sales team gets the information it needs for the first call.",
			],
			close: "A first design for your main service",
			terms:
				"The consultation and first page design are free. I’ll quote separately for the build.",
			benefit: "The first call and page design are free.",
			cta: "Discuss my website",
		},
		operate: {
			title: "Custom software",
			detail: "for your team.",
			pitch:
				"I connect your existing tools and build the screens your team needs. Enter a change once and everyone sees the same update.",
			consultation:
				"On our first call, show me one task that slows your team down. I’ll check which tools can share data and sketch the screen your team needs.",
			ad: {
				title: "All your orders",
				detail: "in one place.",
				pitch:
					"I build custom order software for sales and the warehouse. Change a delivery date once and both teams see it.",
				consultation:
					"On our first call, we’ll walk through an order. I’ll check if a direct connection is enough and sketch a shared order screen for sales and the warehouse.",
				steps: [
					"Your team shows me a recent order. We identify which records someone still updates by hand.",
					"I design the order screen with the people who use it. Sales and the warehouse try changing a date and checking the packing list.",
					"I connect your tools and follow the first deliveries with your team. We also test cancellations and partial shipments.",
				],
				intro:
					"First I check whether your current systems can share data directly. A connection between the order and the packing list may be all you need.",
				close: "A first look at your order screen",
				process: "Which tools can you keep?",
			},
			specialty: "Software development",
			link: "Custom software development",
			summary:
				"Custom business software, internal tools and customer portals. Sebastian Kehle designs the application, connects it to your systems and works with your team through rollout.",
			process: "What can your existing tools do?",
			intro:
				"I sit down with the people who use your software every day. Sometimes connecting two tools is enough to get rid of a manual step.",
			headings: [
				"Find the duplicate work",
				"Try the design",
				"Roll out with your team",
			],
			steps: [
				"We follow one task and identify every point where someone has to copy data or chase an update.",
				"I sketch the missing screen and let your team try a familiar task before I write the code.",
				"I connect your systems and work with your team on the first live cases, including missing approvals and late changes.",
			],
			close: "A first design for your team",
			terms:
				"The initial consultation and first screen design are free. I’ll quote separately for development and integration.",
			benefit: "The call and first screen design are free.",
			cta: "Discuss my workflow",
		},
		automate: {
			title: "Extract PDF data.",
			detail: "Skip the typing.",
			pitch:
				"I connect your inbox to your software. AI extracts order details from PDFs. Your team checks unclear values against the original.",
			consultation:
				"On our first call, describe a typical document without sharing customer data. I’ll map out which fields can go straight into your software and which need a check.",
			ad: {
				title: "Keep project",
				intro:
					"A new date in chat needs to reach the right project. You decide who confirms the change and which calendar the team uses.",
				close: "Your calendar approval process",
				detail: "dates in sync.",
				pitch:
					"I connect your team chat to your calendar. AI matches changes to the right project and updates the event after you approve it.",
				consultation:
					"On our first call, we’ll review how your team agrees on dates and who approves changes. You’ll get an automation plan for your chat and calendar tools.",
				steps: [
					"We identify where your team agrees on dates and which calendar holds the official project schedule.",
					"I connect the chat to the calendar. AI checks a proposed change against the existing event and sends it to the person responsible.",
					"We test what happens when dates change, meetings are cancelled or messages conflict. Only approved changes reach the calendar.",
				],
				process: "From team chat to the project calendar",
				cta: "Discuss my calendar",
				headings: [
					"Choose the source",
					"Connect your calendar",
					"Test approvals",
				],
			},
			specialty: "AI integration",
			link: "Workflow automation",
			summary:
				"AI automation for business processes. Sebastian Kehle connects your systems and sets up the checks and approvals your team needs.",
			process: "From your inbox to your order system",
			intro:
				"You decide which details can go straight into an order and when a colleague needs to approve them.",
			headings: ["Choose the fields", "Connect your inbox", "Test exceptions"],
			steps: [
				"We agree which fields your team needs and what data AI can process.",
				"I connect the inbox to your existing order system and match order numbers, quantities and delivery dates to the right fields.",
				"Your team and I test poor scans, missing pages and duplicate orders before switching on the import.",
			],
			close: "Your PDF import plan",
			terms:
				"The initial consultation and first automation plan are free. I’ll quote separately for implementation and testing.",
			benefit: "The first call and automation plan are free.",
			cta: "Discuss PDF imports",
		},
	},
} as const satisfies Record<Language, Record<Offer, Campaign>>;

// Known ad links carry their message through to the first call.
export function campaignFor(locale: Language, offer: Offer, content?: string) {
	const { ad, ...base } = campaigns[locale][offer];
	const targeted =
		(offer === "launch" && content === "lokale_suche") ||
		(offer === "operate" && content === "custom_software") ||
		(offer === "automate" && content === "terminbestaetigung");
	const order =
		offer === "operate" &&
		(content === "auftrag_418" || content === "order_418");
	return {
		...base,
		...(targeted || order ? ad : {}),
		...(offer === "automate" && content === "pdf_import"
			? {
					pitch:
						locale === "de"
							? "Ich verbinde Ihr Postfach mit Ihrer Software. KI liest Bestellnummer, Menge und Termin aus. Ihr Team prüft unklare Werte."
							: "I connect your inbox to your software. AI extracts order numbers, quantities and delivery dates. Your team checks unclear entries.",
				}
			: {}),
		targeted,
	};
}
