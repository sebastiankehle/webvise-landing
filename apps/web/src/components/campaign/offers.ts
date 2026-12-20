import type { Language, Offer } from "./campaign";

interface Opening {
	consultation: string;
	detail: string;
	pitch: string;
	steps: readonly [string, string, string];
	title: string;
}
interface Campaign extends Opening {
	ad: Opening & { intro?: string; close?: string };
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
				"Ich entwickle mit Ihrem Vertrieb die Inhalte und gestalte die Website. Kunden finden passende Referenzen und können direkt ein Angebot anfragen.",
			consultation:
				"Im Erstgespräch schauen wir uns eine Leistung an, für die Sie mehr Anfragen möchten. Ich zeige Ihnen, welche Informationen Käufern fehlen und wie ich die Seite aufbauen würde.",
			ad: {
				title: "Kunden aus der",
				detail: "Region gewinnen.",
				pitch:
					"Ich entwickle Ihre Website für die lokale Suche. Kunden finden die passende Leistung und sehen Ihre Referenzen aus der Region.",
				consultation:
					"Im Erstgespräch prüfen wir für eine Ihrer Leistungen, wie Kunden Sie vor Ort finden. Sie erfahren, ob sich eine eigene Seite für die Region lohnt und was dafür nötig ist.",
				steps: [
					"Ich analysiere, welche Leistungen in Ihrem Einzugsgebiet gefragt sind und mit welchen Begriffen Kunden danach suchen.",
					"Ich schreibe die Texte und gestalte die Seiten so, dass Interessenten zu jeder Leistung passende Projekte aus ihrer Region finden.",
					"Ich entwickle die Website und betreue sie nach der Veröffentlichung. Neue Standorte und Projekte können wir jederzeit ergänzen.",
				],
			},
			specialty: "Webdesign und SEO",
			link: "Website entwickeln lassen",
			summary:
				"Sebastian Kehle konzipiert und entwickelt Websites für den B2B-Vertrieb und betreut sie nach der Veröffentlichung.",
			process: "So entsteht Ihre Website.",
			intro:
				"Ich übernehme die Recherche, schreibe die Texte und entwickle Ihre Website. Sie bringen die Erfahrung aus Ihren Kundengesprächen ein.",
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
			close: "Welche Aufträge möchten Sie gewinnen?",
			terms:
				"Gespräch und erster Seitenentwurf sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
		},
		operate: {
			title: "Aufträge nur",
			detail: "einmal erfassen.",
			pitch:
				"Ich verbinde Postfach und Auftragssoftware. Ändert der Vertrieb einen Liefertermin, sieht das Lager sofort das neue Datum.",
			consultation:
				"Im Erstgespräch verfolgen wir einen Auftrag durch Ihr Unternehmen. Ich zeige Ihnen, wo sich Ihre Programme verbinden lassen und wann eine eigene Anwendung sinnvoll ist.",
			ad: {
				title: "Aufträge zentral",
				detail: "steuern.",
				pitch:
					"Ich entwickle Software, die Aufträge aus E‑Mails und Excel zusammenführt. Vertrieb und Lager sehen denselben Stand.",
				consultation:
					"Im Erstgespräch gehen wir einen Auftrag vom Eingang bis zum Versand durch. Ich zeige Ihnen, welche Systeme sich verbinden lassen, und schätze den Aufwand ein.",
				steps: [
					"Wir verfolgen einen Auftrag vom Eingang bis zur Lieferung. Dabei klären wir, wo Informationen fehlen oder mehrfach erfasst werden.",
					"Wir legen fest, wer den Auftrag in welcher Phase bearbeitet. Ich gestalte die Ansichten für die einzelnen Rollen im Team.",
					"Ich verbinde die Anwendung mit Ihren bestehenden Systemen und teste mit Ihrem Team, wie sie Änderungen, Rückfragen und Stornierungen verarbeitet.",
				],
			},
			specialty: "Softwareentwicklung",
			link: "Software entwickeln lassen",
			summary:
				"Individuelle Unternehmenssoftware, Kundenportale und interne Anwendungen. Sebastian Kehle übernimmt die Entwicklung, die Anbindung Ihrer Systeme und die Einführung im Betrieb.",
			process: "So entsteht Ihre Anwendung.",
			intro:
				"Ihr Vertrieb sagt einen Liefertermin zu. Das Lager ändert ihn. Ich entwickle die gemeinsame Auftragsansicht, damit beide Teams sofort dasselbe Datum sehen.",
			headings: [
				"Anforderungen",
				"Bedienung und Rollen",
				"Entwicklung und Einführung",
			],
			steps: [
				"Wir klären, wo ein Auftrag eingeht und welche Angaben heute mehrfach erfasst werden.",
				"Der Vertrieb braucht Liefertermine, das Lager eine Packliste. Ich entwerfe beide Ansichten für denselben Auftrag.",
				"Ich verbinde die Anwendung mit Ihren Systemen. Vor dem Start testen wir Teillieferungen, Terminänderungen und Stornierungen.",
			],
			close: "Wann lohnt sich eigene Software?",
			terms:
				"Gespräch und erster Entwurf sind kostenfrei. Für Entwicklung und Integration erhalten Sie ein separates Angebot.",
		},
		automate: {
			title: "Daten aus PDFs.",
			detail: "Ohne Abtippen.",
			pitch:
				"Ich verbinde Ihr Postfach mit Ihrer Software. KI liest Daten aus PDFs, Ihr Team prüft unklare Angaben vor dem Import.",
			consultation:
				"Im Erstgespräch gehen wir ein Dokument durch. Sie erfahren, welche Angaben sich automatisch übernehmen lassen und wie wir den Aufwand für die Prüfung messen.",
			ad: {
				title: "Projekttermine",
				intro:
					"Eine Terminänderung im Chat soll beim richtigen Projekt landen. Sie legen fest, wer die Änderung bestätigt und welcher Kalender für das Team gilt.",
				close: "Wo ändern sich Ihre Projekttermine?",
				detail: "aktuell halten.",
				pitch:
					"Ich verbinde Teamchat und Kalender. Die KI erkennt Terminänderungen und trägt sie nach Ihrer Freigabe ein.",
				consultation:
					"Im Erstgespräch prüfen wir, wie Ihr Team Termine abstimmt und welche Kalender sich anbinden lassen. Wir klären, was die KI vorbereiten kann und wer die Änderung freigibt.",
				steps: [
					"Wir klären, wo Ihr Team Termine vereinbart und welcher Kalender für die Projektplanung verbindlich ist.",
					"Ich richte die Zuordnung zwischen Nachrichten, Projekten und Kalendereinträgen ein. Die KI bereitet jede Änderung zur Freigabe vor.",
					"Wir testen auch Absagen und widersprüchliche Nachrichten. Nur freigegebene Änderungen gelangen in den Kalender.",
				],
			},
			specialty: "KI-Integration",
			link: "Prozesse automatisieren",
			summary:
				"KI für die Abläufe in Ihrem Unternehmen. Sebastian Kehle verbindet Ihre bestehenden Systeme und legt mit Ihrem Team fest, welche Entscheidungen eine Freigabe erfordern.",
			process: "So integriere ich KI in Ihre Prozesse.",
			intro:
				"Eine falsch übernommene Menge kann ein Angebot verändern. Deshalb legen wir gemeinsam fest, wann die KI einen Wert übernehmen darf und wann Ihr Team ihn prüfen muss.",
			headings: [
				"Daten und Quellen",
				"Anbindung Ihrer Software",
				"Prüfung und Freigabe",
			],
			steps: [
				"An typischen Dokumenten klären wir, welche Angaben Ihr Team braucht und wo sie heute eingetragen werden.",
				"Ich verbinde den Posteingang mit Ihrer Software und ordne jedem Wert das richtige Feld zu.",
				"Wir testen auch unvollständige und schlecht lesbare Unterlagen. Unsichere Werte landen mit der Fundstelle bei der zuständigen Person.",
			],
			close: "Was tippt Ihr Team heute noch ab?",
			terms:
				"Gespräch und erster Ablaufplan sind kostenfrei. Für die Umsetzung erhalten Sie ein separates Angebot.",
		},
	},
	en: {
		launch: {
			title: "B2B websites for",
			detail: "more enquiries.",
			pitch:
				"I write, design and build B2B websites that show buyers relevant work and give them a direct way to request a quote.",
			consultation:
				"On our first call, we’ll look at a service you want more enquiries for. I’ll identify what buyers still need to know and outline how I’d structure the page.",
			ad: {
				title: "Reach customers",
				detail: "in your area.",
				pitch:
					"I build websites for local search. Customers can see whether you cover their area and explore projects you’ve completed nearby.",
				consultation:
					"On our first call, we’ll pick a service and a location and look at how customers find you there. I’ll advise whether a local page is worth building and what it would involve.",
				steps: [
					"I research the words customers use when looking for your services in the areas you cover.",
					"I write and design pages that pair each service with relevant work nearby. Customers can judge whether you’re right for their project.",
					"I build and maintain your site. As you expand, I add the areas you serve and the work you’ve completed there.",
				],
			},
			specialty: "Web design and SEO",
			link: "Web design and development",
			summary:
				"Web design and development for B2B companies. Sebastian Kehle handles content, search visibility and enquiry tracking alongside the design and build.",
			process: "How I build your website.",
			intro:
				"I research how buyers search, write the copy and build your site. Your sales team contributes the questions they hear from customers.",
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
			close: "How can your website support sales?",
			terms:
				"The consultation and first page design are free. I’ll quote separately for the build.",
		},
		operate: {
			title: "Enter each",
			detail: "order once.",
			pitch:
				"I connect your inbox to your order system. When sales changes a delivery date, the warehouse sees the update straight away.",
			consultation:
				"On our first call, we’ll walk through one process. I’ll assess whether you can extend your existing software or need a custom application, and what each option would involve.",
			ad: {
				title: "Manage orders",
				detail: "in one place.",
				pitch:
					"I build software that brings orders from emails and spreadsheets into one place for sales and warehouse teams.",
				consultation:
					"On our first call, we’ll trace an order from receipt to dispatch. I’ll identify which systems to connect and give you an initial estimate of the work involved.",
				steps: [
					"We follow an order from receipt to delivery and identify where details go missing or someone has to enter them twice.",
					"I design the order view with your team. We define who takes over at each stage and what they need to know.",
					"I connect the application to your existing systems. Your team and I test changes, queries and cancellations before rollout.",
				],
			},
			specialty: "Software development",
			link: "Custom software development",
			summary:
				"Custom business software, internal tools and customer portals. Sebastian Kehle designs the application, connects it to your systems and works with your team through rollout.",
			process: "How I build your application.",
			intro:
				"Sales promises a delivery date. The warehouse changes it. I build a shared order view so both teams see the new date straight away.",
			headings: [
				"How your team works",
				"Designing the application",
				"Integration and rollout",
			],
			steps: [
				"We follow one order from the moment it comes in and identify where people enter the same details twice.",
				"Sales needs delivery dates. The warehouse needs a packing list. I design both views around the same order.",
				"I connect the application to your systems. We test partial deliveries, date changes and cancellations before rollout.",
			],
			close: "When is custom software worth it?",
			terms:
				"The initial consultation and first screen design are free. I’ll quote separately for development and integration.",
		},
		automate: {
			title: "Extract PDF data.",
			detail: "Skip the typing.",
			pitch:
				"I connect your inbox to your software. AI reads each line item and flags unclear values for your team to check.",
			consultation:
				"On our first call, we’ll look at a document you process regularly. I’ll identify which fields AI can fill and how we can measure the time spent checking them.",
			ad: {
				title: "Keep project",
				intro:
					"A new date in chat needs to reach the right project. You decide who confirms the change and which calendar the team uses.",
				close: "Where does your team agree on dates?",
				detail: "dates in sync.",
				pitch:
					"I connect your team chat to your calendar. AI matches changes to the right project and updates the event after you approve it.",
				consultation:
					"On our first call, we’ll trace a date change from chat to calendar. We’ll discuss which tools to connect and where your team needs to approve changes.",
				steps: [
					"We identify where your team agrees on dates and which calendar holds the official project schedule.",
					"I connect the chat to the calendar. AI checks a proposed change against the existing event and sends it to the person responsible.",
					"We test what happens when dates change, meetings are cancelled or messages conflict. Only approved changes reach the calendar.",
				],
			},
			specialty: "AI integration",
			link: "Workflow automation",
			summary:
				"AI automation for business processes. Sebastian Kehle connects your systems and sets up the checks and approvals your team needs.",
			process: "How AI fits into your operations.",
			intro:
				"A single incorrect quantity can change a quote. We agree when AI can accept a value and when your team needs to check it first.",
			headings: [
				"Fields and sources",
				"Connecting your systems",
				"Testing and approval",
			],
			steps: [
				"We look at the documents you handle, identify the details your team needs and check where they go today.",
				"I connect your inbox to your software and map each value to the right field.",
				"We test incomplete and hard-to-read documents. Reviewers see each flagged value alongside the original passage.",
			],
			close: "What does your team still type in by hand?",
			terms:
				"The initial consultation and first automation plan are free. I’ll quote separately for implementation and testing.",
		},
	},
} as const satisfies Record<Language, Record<Offer, Campaign>>;

const contentIds = {
	launch: "lokale_suche",
	operate: "custom_software",
	automate: "terminbestaetigung",
} as const;
// Only recognised creative IDs select a different promise, visual and walkthrough.
export function campaignFor(locale: Language, offer: Offer, content?: string) {
	const { ad, ...base } = campaigns[locale][offer];
	const matched = content === contentIds[offer];
	return {
		...base,
		...(matched ? ad : {}),
		targeted: matched,
		cta: locale === "de" ? "Erstgespräch anfragen" : "Request a consultation",
	};
}

/** Match the section previews to the same artwork on each campaign. */
export function campaignCover(offer: Offer, locale: string) {
	const lang = locale === "de" ? "de" : "en";
	return {
		launch:
			lang === "de"
				? "/images/case-studies/mp-bau-construction/site-hero.webp"
				: "/images/campaign/site-hero-en.webp",
		operate: `/images/campaign/orders-${lang}.webp`,
		automate: "/images/campaign/memory.webp",
	}[offer];
}
