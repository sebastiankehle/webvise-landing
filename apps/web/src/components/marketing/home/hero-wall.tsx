import Image from "next/image";
import type { CSSProperties } from "react";

import { versioned } from "@/data/asset-version";
import { cn } from "@/lib/utils";

import "./hero-wall.css";

const shots = "/images/case-studies";
const campaign = "/images/campaign";
const wall = "/images/home/wall";

/** One frame. `shape` is its height over its width. With `page`, the picture
 * is a long page (its height over its width) that scrolls inside the frame. */
interface Shot {
	page?: number;
	shape: number;
	src: string;
}
type Tile = Shot | [Shot, Shot];

const wide = (src: string): Shot => ({ shape: 0.508, src });
const view = (src: string): Shot => ({ shape: 0.625, src });
const art = (src: string): Shot => ({ shape: 0.7, src });
const page = (name: string, height: number): Shot => ({
	page: height / 1000,
	shape: 0.6,
	src: `${wall}/pages/${name}.webp`,
});
const phone = (name: string, height: number): Shot => ({
	page: height / 480,
	shape: 2.1,
	src: `${wall}/pages/${name}.webp`,
});

/** The wall, column by column. When the page loads, the middle of each column
 * stands in the middle of the stage: there are Märkische Projekt Bau, the AI
 * artwork and screencurve, with phones on both sides. */
const columns = (lang: "de" | "en"): Tile[][] => {
	const de = lang === "de";
	return [
		[
			page("von-platen", 2014),
			art(`${wall}/floor-plan.webp`),
			page("fz", 2292),
			view(`${shots}/relay/view-3.webp`),
			view(`${shots}/kernspan/assembly-v2.webp`),
		],
		[
			view(`${shots}/keel/hero-v2.webp`),
			art(`${campaign}/booking.webp`),
			[phone("vellkeep-phone", 4062), phone("owl-phone", 4062)],
			art(`${campaign}/orders-${lang}.webp`),
			wide(`${shots}/vellkeep/decision.webp`),
		],
		[
			view(`${shots}/morrow/hero-v3.webp`),
			page(`mpb-${lang}`, 1556),
			art(`${campaign}/memory.webp`),
			page(`screencurve-${lang}`, de ? 1424 : 1410),
			view(`${shots}/kernspan/hero-v2.webp`),
		],
		[
			view(
				versioned(
					`/images/home/work/screencurve-player-3${de ? "-de" : ""}.webp`
				)
			),
			page("vellkeep", 2569),
			[
				phone(`mpb-phone-${lang}`, de ? 2585 : 2480),
				phone("morrow-phone", 4062),
			],
			art(`${wall}/portal-pdf.webp`),
			view(`${shots}/keel/view-2.webp`),
		],
		[
			view(`${shots}/relay/hero-v2.webp`),
			page("owl", 2292),
			[
				phone(`hyyve-phone-${lang}`, 4062),
				phone(`screencurve-phone-${lang}`, de ? 3071 : 3040),
			],
			view(`${shots}/mp-bau-construction/house-section-${lang}.webp`),
			view(`${shots}/morrow/activity-v5.webp`),
		],
	];
};

// How long a column takes to move by one set. Neighbours move against each other.
const SECONDS = [117, 144, 126, 156, 135];

function Frame({
	eager,
	half,
	order,
	shot: { page: length, shape, src },
}: {
	eager: boolean;
	half?: boolean;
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
					? "(min-width: 1322px) 166px, (min-width: 640px) 13vw, 26vw"
					: "(min-width: 1322px) 350px, (min-width: 640px) 27vw, 54vw"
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
		</span>
	);
}

/** The work as one tilted wall of desktop and phone screens. The columns drift
 * slowly against each other, and the long pages scroll inside their frames. */
export default function HeroWall({
	label,
	locale,
}: {
	label: string;
	locale: string;
}) {
	return (
		<div aria-label={label} className="hw" role="img">
			<div className="hw-plane">
				{columns(locale === "de" ? "de" : "en").map((column, c) => (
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
												order={c * 5 + row + side}
												shot={shot}
											/>
										))}
									</span>
								) : (
									<Frame
										eager={eager}
										key={`${copy}-${tile.src}`}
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
