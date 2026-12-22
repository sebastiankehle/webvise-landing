/** Projects whose card opens with a live scene. */
export const projectSceneSlugs = [
	"finanzierungszertifikat",
	"hyyve",
	"keel",
	"kernspan",
	"maerkische-projekt-bau",
	"old-world-labs",
	"rautenberg-pitch-engine",
	"relay",
	"screencurve",
	"vellkeep",
	"von-platen-coaching",
] as const;

export type ProjectSceneSlug = (typeof projectSceneSlugs)[number];

export function hasProjectScene(slug: string): slug is ProjectSceneSlug {
	return (projectSceneSlugs as readonly string[]).includes(slug);
}

/** Cards whose picture holds still or moves for 5 s or less. The rest carry a
 * pause button (WCAG 2.2.2). */
const still = new Set<string>([
	"finanzierungszertifikat",
	"maerkische-projekt-bau",
	"old-world-labs",
	"rautenberg-pitch-engine",
	"relay",
	"vellkeep",
	"von-platen-coaching",
]);

/** Where a card's pause button sits: top right of its picture, or false for a
 * picture that holds still. `framed` is a picture set 8px inside its card. */
export function projectSceneControls(
	slug: string,
	framed = false
): string | false {
	if (!hasProjectScene(slug) || still.has(slug)) {
		return false;
	}
	return framed ? "top-4 right-4" : "top-3 right-3";
}
