/** How a project's page is set: which of its screens stand in the opening, and
 * what the gallery still shows after that. Numbers count the project's
 * pictures. */
interface ProjectWorld {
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
