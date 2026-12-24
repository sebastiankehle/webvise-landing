import Image from "next/image";
import type { CSSProperties } from "react";
import { versioned } from "@/data/asset-version";
import { gridSize } from "@/lib/grid-size";
import { cn } from "@/lib/utils";

import { WallScene, type WallSceneName } from "./hero-wall-live";
import Clip from "./scenes/clip";
import "./hero-wall.css";

const shots = "/images/case-studies";
const wall = "/images/home/wall";

/** One frame. `shape` is its height over its width. With `page`, the picture
 * is a long page (its height over its width) that scrolls inside the frame.
 * With `clip`, a recording plays over the picture, with `scene` a live
 * workflow. */
interface Shot {
	clip?: string;
	page?: number;
	scene?: WallSceneName;
	shape: number;
	src: string;
}
type Tile = Shot | [Shot, Shot];

const view = (src: string): Shot => ({ shape: 0.625, src });
const page = (src: string, height: number, width = 1440): Shot => ({
	page: height / width,
	shape: 0.6,
	src: `/images/home/${src}.webp`,
});
const phone = (name: string, height: number): Shot => ({
	page: height / 480,
	shape: 2.1,
	src: `${wall}/pages/${name}.webp`,
});

/** The wall, column by column. Each project shows its page once, on a desktop
 * or on a phone, and workflows run between the pages. When the page loads, the
 * middle of each column stands in the middle of the stage: there are
 * screencurve, the automation and Märkische Projekt Bau. That column moves
 * down, so screencurve crosses the stage first. */
const columns = (lang: "de" | "en"): Tile[][] => {
	const de = lang === "de";
	const clip = (name: string, shape: number): Shot => ({
		clip: `${wall}/clips/${name}-${lang}.mp4`,
		shape,
		src: `${wall}/clips/${name}-${lang}.webp`,
	});
	const scene = (name: WallSceneName): Shot => ({
		scene: name,
		shape: 0.625,
		src: `${wall}/scenes/${name}-${lang}.webp`,
	});
	return [
		[
			page("work/pages/fz", 4096),
			clip("booking", 0.9),
			scene("rb"),
			[phone("owl-phone", 4062), phone("von-platen-phone", 4430)],
			scene("hyyve"),
		],
		[
			page("work/pages/relay", 3520),
			scene("vk"),
			clip("portal", 1.1),
			scene("automate"),
			view(`${shots}/kernspan/assembly-v2.webp`),
		],
		[
			clip("floor", 0.78),
			clip("screencurve", 0.625),
			clip("automate", 0.82),
			page(`wall/pages/mpb-${lang}`, 1556, 1000),
			clip("deadline", 1.2),
		],
		[
			view(
				versioned(`/images/home/work/screencurve-view-2${de ? "-de" : ""}.webp`)
			),
			clip("orders", 1.08),
			[phone(`hyyve-phone-v2-${lang}`, 4062), phone("morrow-phone", 4062)],
			scene("mpb"),
			scene("keel"),
		],
		[
			view(`${shots}/mp-bau-construction/house-section-${lang}.webp`),
			scene("summary"),
			page("work/pages/vellkeep", 3700),
			view(`${shots}/relay/view-3.webp`),
			view(`${shots}/kernspan/hero-v2.webp`),
		],
	];
};

// How long a column takes to move by one set. Neighbours move against each other.
const SECONDS = [117, 144, 126, 156, 135];

function Frame({
	eager,
	half,
	lang,
	order,
	shot: { clip, page: length, scene, shape, src },
}: {
	eager: boolean;
	half?: boolean;
	lang: "de" | "en";
	order: number;
	shot: Shot;
}) {
	const picture = (
		<Image
			alt=""
			className="object-cover object-top"
			fetchPriority={eager ? "high" : "auto"}
			fill
			loading={eager ? "eager" : "lazy"}
			quality={85}
			sizes={
				half
					? `(min-width: 1322px) ${gridSize(166)}, (min-width: 640px) 13vw, 26vw`
					: `(min-width: 1322px) ${gridSize(350)}, (min-width: 640px) 27vw, 54vw`
			}
			src={src}
		/>
	);
	return (
		<span
			className={cn("hw-tile", half && "flex-1")}
			style={{ aspectRatio: 1 / shape }}
		>
			{length ? (
				<span
					className="hw-page"
					style={
						{
							"--wait": `${(order * 1.7) % 6}s`,
							"--to": `${((shape / length - 1) * 100).toFixed(2)}%`,
							aspectRatio: 1 / length,
						} as CSSProperties
					}
				>
					{picture}
				</span>
			) : (
				picture
			)}
			{clip && <Clip src={clip} />}
			{scene && <WallScene lang={lang} name={scene} />}
		</span>
	);
}

/** The work as one tilted wall. The columns drift slowly against each other,
 * the long pages scroll inside their frames and the workflows play. */
export default function HeroWall({
	label,
	locale,
}: {
	label: string;
	locale: string;
}) {
	const lang = locale === "de" ? "de" : "en";
	return (
		<div aria-label={label} className="hw" role="img">
			<div className="hw-plane" inert>
				{columns(lang).map((column, c) => (
					<div
						className="hw-col"
						key={SECONDS[c]}
						style={{ "--seconds": `${SECONDS[c]}s` } as CSSProperties}
					>
						{/* The set twice, so the drift loops without a seam */}
						{[false, true].map((copy) =>
							column.map((tile, row) => {
								const eager = !copy && c > 0 && c < 4 && row > 0 && row < 4;
								return Array.isArray(tile) ? (
									<span className="hw-pair" key={`${copy}-${tile[0].src}`}>
										{tile.map((shot, side) => (
											<Frame
												eager={eager}
												half
												key={shot.src}
												lang={lang}
												order={c * 5 + row + side}
												shot={shot}
											/>
										))}
									</span>
								) : (
									<Frame
										eager={eager}
										key={`${copy}-${tile.src}`}
										lang={lang}
										order={c * 5 + row}
										shot={tile}
									/>
								);
							})
						)}
					</div>
				))}
			</div>
		</div>
	);
}
