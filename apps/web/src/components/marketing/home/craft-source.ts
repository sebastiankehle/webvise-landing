/** The lines shown beside the damper, copied from
 * `scenes/kernspan/damper-stage.ts` in the order the scroll runs through them.
 * A test checks each one against that file, so the page never shows code that
 * does not run. `value` names the number the line holds right now. */
export const CRAFT_SOURCE: { code: string; value: string }[] = [
	{ code: "const j = clamp01(scroll);", value: "held" },
	{ code: "ground.copy(paper).lerp(stage, dark);", value: "ground" },
	{ code: "const explode = track(j, EXPLODE);", value: "explode" },
	{ code: "part.rotation.y = track(j, ROT_Y);", value: "y" },
	{ code: "inner.rotation.y = roll(j) + spin;", value: "roll" },
];
