import type { Offering, OfferingGroupKey } from "@/data/offerings";

/** The colour a page opens in, and the tone of the text on it: dark unless
 * told. Without a colour the page keeps the site's own neutral ground. */
export interface World {
	ground?: string;
	ink?: "light";
}

/** How a project's page is set: which of its screens stand in the opening, and
 * what the gallery still shows after that. Numbers count the project's
 * pictures. Every project stands on the site's own ground, so none sets a
 * colour. */
interface ProjectWorld extends World {
	gallery: number[];
	/** The two windows behind and before the main one, and the main one's
	 * picture where the cover would not read as a screen. */
	windows: { back: number; front: number; main?: number };
}

const projectWorlds: Partial<Record<string, ProjectWorld>> = {
	finanzierungszertifikat: {
		gallery: [0, 1],
		windows: { back: 0, front: 2 },
	},
	hyyve: {
		gallery: [0, 1],
		windows: { back: 1, front: 0 },
	},
	keel: {
		gallery: [1, 2],
		windows: { back: 2, front: 1 },
	},
	kernspan: {
		gallery: [0, 1, 2],
		windows: { back: 1, front: 2 },
	},
	"maerkische-projekt-bau": {
		gallery: [1, 2],
		windows: { back: 1, front: 0, main: 3 },
	},
	morrow: {
		gallery: [0, 1, 2],
		windows: { back: 2, front: 1 },
	},
	"old-world-labs": {
		gallery: [1, 2],
		windows: { back: 2, front: 0 },
	},
	"rautenberg-pitch-engine": {
		gallery: [1],
		windows: { back: 3, front: 1, main: 0 },
	},
	relay: {
		gallery: [0, 1, 2],
		windows: { back: 1, front: 0 },
	},
	screencurve: {
		gallery: [1, 2],
		windows: { back: 0, front: 2 },
	},
	vellkeep: {
		gallery: [1, 2],
		windows: { back: 2, front: 1 },
	},
	"von-platen-coaching": {
		gallery: [0, 1, 2],
		windows: { back: 1, front: 0 },
	},
	webvise: {
		gallery: [0, 1, 2, 3],
		windows: { back: 1, front: 0 },
	},
	"young-leaders": {
		gallery: [1, 2],
		windows: { back: 1, front: 2 },
	},
};

/** A project's world. One not listed shows all its
 * pictures. */
export function projectWorld(
	slug: string,
	images: string[] | undefined
): ProjectWorld {
	return (
		projectWorlds[slug] ?? {
			gallery: images?.map((_, index) => index) ?? [],
			windows: { back: 0, front: 1 },
		}
	);
}

/** The offers' colours, as on their funnel pages. */
const offerWorlds: Record<OfferingGroupKey, World> = {
	automate: { ground: "#ebe7fb" },
	launch: { ground: "#dfe6ee" },
	operate: { ground: "#082924", ink: "light" },
};

/** Services with a picture of their own open in that picture's colour. */
const pictureWorlds: Partial<Record<string, World>> = {
	"agentic-workflow-automation": { ground: "#2347ca", ink: "light" },
	"ai-automation": { ground: "#163635", ink: "light" },
	"ai-chatbots": { ground: "#dfe8ef" },
	"ai-consulting": { ground: "#142e30", ink: "light" },
	"booking-event-platforms": { ground: "#101735", ink: "light" },
	coaching: { ground: "#17213a", ink: "light" },
	"company-brain-memory-systems": { ground: "#dee8ff" },
	"seo-geo": { ground: "#e6eefb" },
};

export function serviceWorld({ group, slug }: Offering): World {
	return pictureWorlds[slug] ?? offerWorlds[group];
}
