import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { CRAFT_SOURCE } from "@/components/marketing/home/craft-source";

const loop = readFileSync(
	join(
		process.cwd(),
		"src/components/marketing/home/scenes/kernspan/damper-stage.ts"
	),
	"utf8"
)
	.split("\n")
	.map((line) => line.trim());

describe("code beside the damper", () => {
	it.each(CRAFT_SOURCE)("runs on the page: $code", ({ code }) => {
		expect(loop).toContain(code.trim());
	});
});
