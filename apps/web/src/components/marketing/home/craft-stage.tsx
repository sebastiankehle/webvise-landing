"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { CRAFT_SOURCE } from "./craft-source";
import type { DamperFrame, DamperStage } from "./scenes/kernspan/damper-stage";
import "./craft-stage.css";

/** The part before it comes apart. */
const STILL = "/images/case-studies/kernspan/damper-lit-3.webp";
/** Below this width the picture stands above the copy, not beside it. */
const DESKTOP = 1024;
/** A point of the journey where the part stands apart. */
const APART = 0.5;
/** How dark the ground still is where dark text starts to read better on it
 * than light text. */
const FLIP = 0.76;
/** The shortest drawing, in pixels, whose labels do not run into each other. */
const LEGIBLE = 170;

/** The parts that carry a label while the stack stands apart, and the side
 * of the axis the label stands on. Neighbours take opposite sides, so no two
 * labels meet while the part lies level. */
const CALLOUTS = [
	{ part: "Lagerauge oben", side: -1 },
	{ part: "Gehäuse", side: 1 },
	{ part: "Hauptkörper", side: -1 },
	{ part: "Druckfeder", side: 1 },
	{ part: "Bodenventil", side: -1 },
] as const;

/** Where a label's text starts, in lengths of its leader line. */
const GAP = 1.1;
/** Pixels a label keeps from the edge of the picture. */
const EDGE = 16;

const degrees = (radians: number) => Math.round((radians * 180) / Math.PI);

/** Resolves once the page has not scrolled for a moment, or `el` is half a
 * window away. Building the part blocks a slow phone long enough to make a
 * moving page stutter. */
const scrollRest = (el: HTMLElement) =>
	new Promise<void>((resolve) => {
		let timer = 0;
		const done = () => {
			window.removeEventListener("scroll", wait);
			resolve();
		};
		const wait = () => {
			clearTimeout(timer);
			timer = window.setTimeout(
				done,
				el.getBoundingClientRect().top < innerHeight * 1.5 ? 0 : 140
			);
		};
		window.addEventListener("scroll", wait, { passive: true });
		wait();
	});

interface Label {
	line?: HTMLElement | null;
	node: HTMLElement | null;
	part: string;
	side: number;
	text?: HTMLElement | null;
	width: number;
}

/** Hang each label off its part, square to the damper's axis, wherever the
 * axis points in this frame. As its part comes to rest the leader draws out to
 * `reach`, then the name appears. `room` is what the picture has to the right
 * edge of the window. */
function place(
	frame: DamperFrame,
	labels: Label[],
	reach: number,
	room: number
) {
	const at = (name: string) => frame.parts.find((part) => part.name === name);
	const top = at("Lagerauge oben");
	const foot = at("Lagerauge unten");
	if (!(top && foot)) {
		return;
	}
	const legible = Math.hypot(foot.x - top.x, foot.y - top.y) > LEGIBLE;
	const axis = Math.atan2(foot.y - top.y, foot.x - top.x);
	for (const { line, node, part, side, text, width } of labels) {
		const spot = at(part);
		if (!(line && node && spot && text)) {
			continue;
		}
		const shown = legible ? Math.max(0, (spot.gone - 0.75) / 0.25) : 0;
		const angle = axis + (side * Math.PI) / 2;
		const x = Math.cos(angle) * reach;
		const y = Math.sin(angle) * reach;
		node.style.opacity = String(Math.min(1, shown * 4));
		text.style.opacity = String(Math.max(0, shown * 2 - 1));
		node.style.transform = `translate(${spot.x}px, ${spot.y}px)`;
		line.style.transform = `rotate(${angle}rad) scaleX(${reach * shown})`;
		// Past the line's end, on the side the line points to
		const left = x * GAP + (width * (Math.cos(angle) - 1)) / 2;
		const most = room - EDGE - width - spot.x;
		text.style.transform = `translate(${Math.max(
			EDGE - spot.x,
			Math.min(most, left)
		)}px, ${y * GAP}px) translateY(${50 * Math.sin(angle) - 50}%)`;
	}
}

/** One part, drawn by the page's own code. The page holds the stage in the
 * window, and the scroll position is the only input while it does: ground,
 * part, labels and the values beside the lines all belong to that one point.
 * Three.js loads with the first scroll,
 * so the part is there before the stage is. Without WebGL the still stands
 * in, and under reduced motion the part stands apart without moving. */
export default function CraftStage({
	children,
	codeNote,
	first = false,
	id,
	parts,
}: {
	children: ReactNode;
	codeNote: string;
	/** The stage opens the page, so its picture loads right away. */
	first?: boolean;
	id: string;
	/** What each labelled part is called in this language. */
	parts: Record<string, string>;
}) {
	const track = useRef<HTMLElement>(null);
	const hold = useRef<HTMLDivElement>(null);
	const stand = useRef<HTMLDivElement>(null);
	const picture = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const [mode, setMode] = useState<"wait" | "live" | "still">("wait");

	useEffect(() => {
		const el = stand.current;
		const path = hold.current;
		const section = track.current;
		const frameBox = picture.current;
		if (!(el && path && section && frameBox)) {
			return;
		}
		const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const slot = (name: string) =>
			el.querySelector<HTMLElement>(`[data-slot="${name}"]`);
		const out = CRAFT_SOURCE.map(({ value }) => ({
			line: slot(value)?.parentElement,
			node: slot(value),
			value,
		}));
		const labels: Label[] = CALLOUTS.map(({ part, side }) => {
			const node = slot(`part-${part}`);
			const text = node?.querySelector<HTMLElement>("span");
			return {
				line: node?.querySelector<HTMLElement>("i"),
				node,
				part,
				side,
				text,
				width: text?.offsetWidth ?? 0,
			};
		});
		const onFrame = (frame: DamperFrame) => {
			const { dark, explode, ground, journey, roll, rotation } = frame;
			const under = journey > 0 && journey < 1;
			// What each line holds now, and whether it is moving something
			const now: Record<string, [text: string, moves: boolean]> = {
				explode: [explode.toFixed(3), explode > 0 && explode < 1],
				ground: [ground, dark > 0 && dark < 1],
				held: [journey.toFixed(3), under],
				roll: [`${degrees(roll)}°`, true],
				y: [`${degrees(rotation[1])}°`, under],
			};
			for (const { line, node, value } of out) {
				const [text, moves] = now[value];
				if (node && node.textContent !== text) {
					node.textContent = text;
				}
				line?.toggleAttribute("data-on", moves);
			}
			section.style.setProperty("--ground", ground);
			section.style.setProperty("--dark", dark.toFixed(3));
			section.dataset.ground = dark > FLIP ? "dark" : "paper";
			const room = frameBox.clientWidth;
			place(frame, labels, innerWidth >= DESKTOP ? 88 : 46, room);
		};

		let gone = false;
		let stage: DamperStage | null = null;
		/** The share of the held stretch the page has scrolled: below 0 before
		 * it, above 1 after. */
		const onScroll = () => {
			const { bottom, height, top } = path.getBoundingClientRect();
			if (top < innerHeight && bottom > 0) {
				const rest = Number.parseFloat(getComputedStyle(el).top);
				stage?.scrub((rest - top) / (height - el.clientHeight));
			}
		};
		const mount = async () => {
			try {
				const { mountDamper } = await import("./scenes/kernspan/damper-stage");
				await scrollRest(el);
				if (gone || !canvas.current) {
					return;
				}
				stage = await mountDamper(canvas.current, frameBox, {
					fill: innerWidth >= DESKTOP ? 0.9 : 0.84,
					onFrame,
					pass: true,
				});
			} catch {
				// No WebGL: the still stays.
			}
			if (gone) {
				stage?.dispose();
				return;
			}
			if (!stage) {
				setMode("still");
				return;
			}
			setMode("live");
			if (reduced) {
				stage.scrub(APART);
				return;
			}
			window.addEventListener("scroll", onScroll, { passive: true });
			window.addEventListener("resize", onScroll);
			onScroll();
		};
		const start = () => {
			near.disconnect();
			window.removeEventListener("scroll", start);
			mount();
		};
		const near = new IntersectionObserver(
			([entry]) => entry?.isIntersecting && start(),
			{ rootMargin: "50%" }
		);
		near.observe(el);
		window.addEventListener("scroll", start, { passive: true });
		return () => {
			gone = true;
			near.disconnect();
			window.removeEventListener("scroll", start);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			stage?.dispose();
		};
	}, []);

	return (
		<section
			className="cs-track"
			data-ground="dark"
			data-mode={mode}
			id={id}
			ref={track}
		>
			<div className="cs-copy">{children}</div>
			<div className="cs-hold" ref={hold}>
				<div className="cs" ref={stand}>
					<div aria-hidden="true" className="cs-part" ref={picture}>
						<Image
							alt=""
							className="cs-still object-contain"
							fill
							preload={first}
							sizes="(min-width: 1024px) min(100vw - 504px, 100vh), 24rem"
							src={STILL}
						/>
						<canvas className="cs-canvas" ref={canvas} />
						{CALLOUTS.map(({ part }) => (
							<span className="cs-label" data-slot={`part-${part}`} key={part}>
								<i />
								<span>{parts[part]}</span>
							</span>
						))}
					</div>
					<figure className="cs-code">
						<figcaption>{codeNote}</figcaption>
						<pre>
							<code>
								{CRAFT_SOURCE.map(({ code, value }) => (
									<span className="cs-line" key={code}>
										<span>{code}</span>
										<span
											aria-hidden="true"
											className="cs-value"
											data-slot={value}
										/>
									</span>
								))}
							</code>
						</pre>
					</figure>
				</div>
			</div>
		</section>
	);
}
