import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { env } from "@webvise-app/env/server";

const screenshots = new Set([
	"homepage.webp",
	"opportunities.webp",
	"timetable.webp",
	"participant-plan.webp",
	"travel-grant.webp",
	"event-catalogue.webp",
	"application-steps.webp",
]);

// Serve the screenshots only alongside the private development preview.
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ image: string }> }
) {
	const { image } = await params;
	if (env.NODE_ENV !== "development" || !screenshots.has(image)) {
		return new Response(null, { status: 404 });
	}
	const directory = join(
		process.cwd(),
		"content/case-study-previews/young-leaders"
	);
	const data = await readFile(join(directory, image));
	return new Response(new Uint8Array(data), {
		headers: {
			"Content-Type": "image/webp",
			"Cache-Control": "private, no-store",
		},
	});
}
