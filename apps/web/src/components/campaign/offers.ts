import type { Language, Offer } from "./campaign";

interface Opening {
	consultation: string;
	detail: string;
	pitch: string;
	steps: readonly [string, string, string];
	title: string;
}
interface Campaign extends Opening {
	ad: Opening & { intro?: string; close?: string; process?: string };
	benefit: string;
	close: string;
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
				"Ich entwickle Websites für B2B-Unternehmen. Ihre Kunden sehen zu jeder Leistung passende Projekte und können direkt ein Angebot anfragen.",
			consultation:
				"Im Erstgespräch schauen wir uns eine Leistung an und klären, was Käufer vor der Anfrage wissen wollen. Sie erhalten einen ersten Entwurf für diese Seite.",
			ad: {
				title: "Webdesign für",
				detail: "mehr Anfragen.",
				pitch:
					"Ich entwickle Ihre Website für die lokale Suche. Kunden sehen Projekte aus ihrer Nähe und können direkt ein Angebot anfragen.",
				consultation:
					"Im Erstgespräch prüfen wir für eine Leistung, wie Kunden Sie in Ihrer Region finden. Sie erhalten einen ersten Seitenentwurf mit passenden Referenzen und einem direkten Weg zur Anfrage.",
				steps: [
					"Ich analysiere, welche Leistungen in Ihrem Einzugsgebiet gefragt sind und mit welchen Begriffen Kunden danach suchen.",
					"Ich schreibe die Texte und gestalte die Seiten so, dass Interessenten zu jeder Leistung passende Projekte aus ihrer Region finden.",
					"Ich entwickle die Website und betreue sie nach der Veröffentlichung. Neue Standorte und Projekte können wir jederzeit ergänzen.",
				],
				intro:
					"Wir wählen eine Leistung und einen Ort, an dem Sie Kunden gewinnen möchten. Ich entwickle die Seite von der Suchanfrage bis zum Kontakt.",
				close: "Wo möchten Sie gefunden werden?",
			},
			specialty: "Webdesign und SEO",
			link: "Website entwickeln lassen",
			summary:
				"Sebastian Kehle konzipiert und entwickelt Websites für den B2B-Vertrieb und betreut sie nach der Veröffentlichung.",
			process: "Von der ersten Skizze zur fertigen Website",
			intro:
				"Wir starten mit den Fragen, die Ihr Vertrieb vor einem Auftrag beantwortet. Daraus entwickle ich den Aufbau, die Texte und die Gestaltung.",
			headings: [
				"Vertrieb und Suche",
				"Inhalte und Gestaltung",
				"Entwicklung und Betrieb",
			],
			steps: [
				"Wir klären, welche Aufträge Sie gewinnen möchten. Ich gleiche die Fragen aus Ihren Vertriebsgesprächen mit den Suchanfragen Ihrer Kunden ab.",
				"Ich schreibe die Texte und gestalte für jede zentrale Leistung eine Seite mit passenden Referenzen und einem direkten Weg zur Anfrage.",
				"Ich entwickle die Website und betreue sie nach der Veröffentlichung. Änderungen können Sie vorab über einen Vorschaulink prüfen.",
			],
			close: "Welche Leistung möchten Sie besser zeigen?",
			terms:
				"Gespräch und erster Seitenentwurf sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Gespräch und Seitenentwurf sind kostenfrei.",
		},
		operate: {
			title: "Individuelle Software",
			detail: "für Ihr Team.",
			pitch:
				"Ich entwickle Portale und interne Anwendungen, die Ihre Systeme verbinden. Ihr Team gibt Daten nur einmal ein.",
			consultation:
				"Im Erstgespräch gehen wir einen typischen Ablauf durch. Ich prüfe, ob eine Schnittstelle genügt oder eine eigene Anwendung sinnvoll ist. Sie erhalten einen ersten Entwurf der wichtigsten Ansicht.",
			ad: {
				title: "Alle Aufträge",
				detail: "auf einen Blick.",
				pitch:
					"Ich entwickle individuelle Auftragssoftware. Ändert der Vertrieb einen Liefertermin, sieht das Lager sofort das neue Datum.",
				consultation:
					"Im Erstgespräch prüfen wir anhand eines Auftrags, welche Ihrer Systeme sich verbinden lassen. Sie erhalten einen ersten Entwurf der gemeinsamen Auftragsansicht.",
				steps: [
					"Wir verfolgen einen Auftrag vom Eingang bis zur Lieferung. Dabei klären wir, wo Informationen fehlen oder mehrfach erfasst werden.",
					"Wir legen fest, wer den Auftrag in welcher Phase bearbeitet. Ich gestalte die Ansichten für die einzelnen Rollen im Team.",
					"Ich verbinde die Anwendung mit Ihren bestehenden Systemen und teste mit Ihrem Team, wie sie Änderungen, Rückfragen und Stornierungen verarbeitet.",
				],
				intro:
					"Ihr Team zeigt mir einen Auftrag, den es heute in mehreren Programmen pflegt. Gemeinsam legen wir fest, wo welche Angaben entstehen und wer sie ändern darf.",
				close: "Wo erfassen Sie Aufträge doppelt?",
			},
			specialty: "Softwareentwicklung",
			link: "Software entwickeln lassen",
			summary:
				"Individuelle Unternehmenssoftware, Kundenportale und interne Anwendungen. Sebastian Kehle übernimmt die Entwicklung, die Anbindung Ihrer Systeme und die Einführung im Betrieb.",
			process: "So entsteht Ihre Software",
			intro:
				"Sie zeigen mir, was Ihr Team heute von Hand überträgt. Wir prüfen, ob sich Ihre Programme direkt verbinden lassen oder ob Ihr Team eine eigene Anwendung braucht.",
			headings: [
				"Ablauf verstehen",
				"Oberfläche entwerfen",
				"Entwicklung und Einführung",
			],
			steps: [
				"Wir verfolgen einen Vorgang vom Eingang bis zum Abschluss. Wo muss jemand Daten erneut eingeben oder nach dem aktuellen Stand fragen?",
				"Ich entwerfe die wichtigsten Ansichten. Die Mitarbeiter, die später damit arbeiten, prüfen sie an einem echten Vorgang.",
				"Ich binde die Anwendung an Ihre Systeme an und teste mit Ihrem Team auch Ausnahmen wie eine nachträgliche Änderung oder eine fehlende Freigabe.",
			],
			close: "Brauchen Sie eine eigene Anwendung?",
			terms:
				"Gespräch und erster Entwurf sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Gespräch und erster Entwurf sind kostenfrei.",
		},
		automate: {
			title: "Daten aus PDFs.",
			detail: "Ohne Abtippen.",
			pitch:
				"Ich verbinde Ihr Postfach mit Ihrer Software. Die KI liest PDFs aus. Ihr Team prüft unklare Werte am Original.",
			consultation:
				"Im Erstgespräch klären wir, welche Felder sich automatisch übernehmen lassen. Sie brauchen keine Kundendaten zu schicken. Für den ersten Ablaufplan genügt eine Beschreibung.",
			ad: {
				title: "Projekttermine",
				intro:
					"Eine Terminänderung im Chat soll beim richtigen Projekt landen. Sie legen fest, wer die Änderung bestätigt und welcher Kalender für das Team gilt.",
				close: "Wo ändern sich Ihre Projekttermine?",
				detail: "aktuell halten.",
				pitch:
					"Ich verbinde Teamchat und Kalender. Die KI erkennt Terminänderungen und trägt sie nach Ihrer Freigabe ein.",
				consultation:
					"Im Erstgespräch klären wir, wo Ihr Team Termine abstimmt und wer Änderungen freigibt. Sie erhalten einen Ablaufplan für Ihre Chat- und Kalendersysteme.",
				steps: [
					"Wir klären, wo Ihr Team Termine vereinbart und welcher Kalender für die Projektplanung verbindlich ist.",
					"Ich richte die Zuordnung zwischen Nachrichten, Projekten und Kalendereinträgen ein. Die KI bereitet jede Änderung zur Freigabe vor.",
					"Wir testen auch Absagen und widersprüchliche Nachrichten. Nur freigegebene Änderungen gelangen in den Kalender.",
				],
				process: "Vom Chat in den Projektkalender",
			},
			specialty: "KI-Integration",
			link: "Prozesse automatisieren",
			summary:
				"KI für die Abläufe in Ihrem Unternehmen. Sebastian Kehle verbindet Ihre bestehenden Systeme und legt mit Ihrem Team fest, welche Entscheidungen eine Freigabe erfordern.",
			process: "So kommt die Bestellung in Ihr System",
			intro:
				"Eine falsche Stückzahl kann eine ganze Lieferung verzögern. Wir legen fest, welche Angaben direkt ins System dürfen und wo Ihr Team entscheiden muss.",
			headings: [
				"Daten und Quellen",
				"Anbindung Ihrer Software",
				"Prüfung und Freigabe",
			],
			steps: [
				"Sie zeigen mir an einer typischen Bestellung, wo Menge, Bestellnummer und Liefertermin stehen. Wir legen fest, welche Daten die KI verarbeiten darf.",
				"Ich verbinde Ihr Postfach mit der Auftragssoftware und ordne jedem Wert das richtige Feld zu. Ihre bisherigen Programme bleiben im Einsatz.",
				"Wir testen unvollständige und schlecht lesbare PDFs. Bei unklaren Werten sieht Ihr Team die Fundstelle und gibt den Eintrag vor dem Import frei.",
			],
			close: "Welche Dokumente kosten Ihr Team Zeit?",
			terms:
				"Gespräch und erster Ablaufplan sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
			benefit: "Gespräch und Ablaufplan sind kostenfrei.",
		},
	},
	en: {
		launch: {
			title: "B2B websites for",
			detail: "more enquiries.",
			pitch:
				"I build B2B websites that pair each service with relevant work. Buyers can see what you’ve delivered and request a quote directly.",
			consultation:
				"On our first call, we’ll choose one service and work out what a buyer needs to know before asking for a quote. You’ll get an initial design for that page.",
			ad: {
				title: "Web design for",
				detail: "more enquiries.",
				pitch:
					"I build websites for local search. Buyers can see projects you’ve completed nearby and ask for a quote directly.",
				consultation:
					"On our first call, we’ll look at how people find your service locally. You’ll get a first page design with relevant projects and a clear way to ask for a quote.",
				steps: [
					"I research the words customers use when looking for your services in the areas you cover.",
					"I write and design pages that pair each service with relevant work nearby. Customers can judge whether you’re right for their project.",
					"I build and maintain your site. As you expand, I add the areas you serve and the work you’ve completed there.",
				],
				intro:
					"We choose one service and one location where you want to reach customers. I build the page around what local buyers search for.",
				close: "Where do you want customers to find you?",
			},
			specialty: "Web design and SEO",
			link: "Web design and development",
			summary:
				"Web design and development for B2B companies. Sebastian Kehle handles content, search visibility and enquiry tracking alongside the design and build.",
			process: "From first sketch to live website",
			intro:
				"We start with the questions your sales team answers before a customer buys. I use those questions to plan, write and build the pages.",
			headings: [
				"Sales and search",
				"Content and design",
				"Development and support",
			],
			steps: [
				"We identify the work you want to win and the questions buyers ask before they choose a supplier.",
				"I write the copy and design pages that pair each service with relevant work and a direct way to request a quote.",
				"I build and test your website and maintain it after launch. You can review changes before they go live.",
			],
			close: "Which service would you like to showcase?",
			terms:
				"The consultation and first page design are free. I’ll quote separately for the build.",
			benefit: "The call and first page design are free.",
		},
		operate: {
			title: "Custom software",
			detail: "for your team.",
			pitch:
				"I build portals and internal tools that connect your systems. Your team enters data once and everyone sees the same updates.",
			consultation:
				"On our first call, we’ll walk through a typical task. I’ll assess whether connecting your existing tools is enough or a new application would help. You’ll get a first design for the main screen.",
			ad: {
				title: "All your orders",
				detail: "in one place.",
				pitch:
					"I build custom order software. When sales changes a delivery date, the warehouse sees the new date straight away.",
				consultation:
					"On our first call, we’ll look at a recent order and identify which of your systems can share the data. You’ll get a first design for a shared order screen.",
				steps: [
					"We follow an order from receipt to delivery and identify where details go missing or someone has to enter them twice.",
					"I design the order view with your team. We define who takes over at each stage and what they need to know.",
					"I connect the application to your existing systems. Your team and I test changes, queries and cancellations before rollout.",
				],
				intro:
					"Your team shows me an order they keep up to date in several tools. We agree where each detail comes from and who can change it.",
				close: "Where does your team enter orders twice?",
			},
			specialty: "Software development",
			link: "Custom software development",
			summary:
				"Custom business software, internal tools and customer portals. Sebastian Kehle designs the application, connects it to your systems and works with your team through rollout.",
			process: "How I build your software",
			intro:
				"Show me what your team copies by hand today. We’ll check what your existing software can already do and what’s missing.",
			headings: [
				"Follow the work",
				"Design the screens",
				"Integration and rollout",
			],
			steps: [
				"We follow one task from start to finish and find where someone has to enter data twice or ask for an update.",
				"I sketch the screens with the people who’ll use them. They try the design on a real task.",
				"I connect the application to your systems and test how it handles exceptions such as late changes or missing approvals.",
			],
			close: "Do you need a custom application?",
			terms:
				"The initial consultation and first screen design are free. I’ll quote separately for development and integration.",
			benefit: "The call and first screen design are free.",
		},
		automate: {
			title: "Extract PDF data.",
			detail: "Skip the typing.",
			pitch:
				"I connect your inbox to your software. AI extracts order details from PDFs. Your team checks unclear values against the original.",
			consultation:
				"On our first call, we’ll identify which fields can be filled automatically. You can describe a typical order without sharing customer data. I’ll outline the import and review steps.",
			ad: {
				title: "Keep project",
				intro:
					"A new date in chat needs to reach the right project. You decide who confirms the change and which calendar the team uses.",
				close: "Where does your team agree on dates?",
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
			},
			specialty: "AI integration",
			link: "Workflow automation",
			summary:
				"AI automation for business processes. Sebastian Kehle connects your systems and sets up the checks and approvals your team needs.",
			process: "How orders reach your system",
			intro:
				"One wrong quantity can delay a whole delivery. We agree which values can go straight into your system and which need a person to check them.",
			headings: [
				"Fields and sources",
				"Connecting your systems",
				"Testing and approval",
			],
			steps: [
				"We look at where the quantity, order number and delivery date appear on a typical order. You decide what data AI can process.",
				"I connect your inbox to your order system and map each value to the right field. Your team keeps the tools it already uses.",
				"We test incomplete or hard-to-read PDFs. If a value is unclear, your team sees the source and approves it before import.",
			],
			close: "Which documents take up your team’s time?",
			terms:
				"The initial consultation and first automation plan are free. I’ll quote separately for implementation and testing.",
			benefit: "The call and first automation plan are free.",
		},
	},
} as const satisfies Record<Language, Record<Offer, Campaign>>;

// Only known ad links change the headline. Each keeps its own artwork.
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
							? "Ich integriere KI in Ihre Software. Sie übernimmt Bestellnummer, Menge und Liefertermin aus PDFs. Ihr Team prüft unklare Werte."
							: "I integrate AI into your software to extract order numbers, quantities and delivery dates from PDFs. Your team checks anything unclear.",
				}
			: {}),
		targeted,
		cta: locale === "de" ? "Erstgespräch anfragen" : "Request a consultation",
	};
}
