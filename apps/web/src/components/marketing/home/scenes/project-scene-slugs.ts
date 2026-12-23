/** Projects whose card opens with a live scene. */
export const projectSceneSlugs = [
	"finanzierungszertifikat",
	"hyyve",
	"keel",
	"kernspan",
	"maerkische-projekt-bau",
	"morrow",
	"old-world-labs",
	"rautenberg-pitch-engine",
	"relay",
	"screencurve",
	"vellkeep",
	"von-platen-coaching",
	"webvise",
] as const;

export type ProjectSceneSlug = (typeof projectSceneSlugs)[number];

export function hasProjectScene(slug: string): slug is ProjectSceneSlug {
	return (projectSceneSlugs as readonly string[]).includes(slug);
}

/** Where a card's pause button sits: top right of its picture, or false for
 * one that moves for 5 s or less (WCAG 2.2.2). `framed` is a picture set 8px
 * inside its card. */
export function projectSceneControls(
	slug: string,
	framed = false
): string | false {
	if (!hasProjectScene(slug) || slug === "maerkische-projekt-bau") {
		return false;
	}
	return framed ? "top-4 right-4" : "top-3 right-3";
}
