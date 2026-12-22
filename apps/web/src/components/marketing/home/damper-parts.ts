import { getTranslations } from "next-intl/server";

/** The damper's labelled parts, by their names in the drawing. */
const names = [
	"Lagerauge oben",
	"Gehäuse",
	"Druckfeder",
	"Hauptkörper",
	"Bodenventil",
];

/** What each labelled part is called in the page's language. */
export async function damperParts(): Promise<Record<string, string>> {
	const t = await getTranslations("home.bento.damper.parts");
	return Object.fromEntries(names.map((name, index) => [name, t(`${index}`)]));
}
