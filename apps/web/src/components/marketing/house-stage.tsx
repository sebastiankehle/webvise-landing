"use client";

import { MoveHorizontal } from "lucide-react";
import { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { type FocusEvent, type PointerEvent, useEffect, useRef } from "react";

import styles from "./house-stage.module.css";

const PICTURES = "/images/case-studies/mp-bau-construction/hero";
/** The two edges, in percent of the picture's width. The style sheet moves
 * everything by them. */
const EDGES = ["--house-shell", "--house-built"] as const;
/** From this distance on a touch is a drag, not a tap or a scroll. */
const SLOP = 5;
/** So far from the window's sides a pointer already uncovers a whole view. */
const SIDE = 12;

const picture = (name: string, sizes: string) => {
	const { src, srcSet } = getImageProps({
		alt: "",
		fill: true,
		sizes,
		src: `${PICTURES}/${name}.webp`,
	}).props;
	return { src, srcSet };
};

/** The house from the client's viewpoint, all of it on a wide screen and the
 * visible part on a phone. */
function View({ name }: { name: "house" | "shell" }) {
	const wide = "max(100vw, min(125vw, 128rem))";
	return (
		<picture>
			<source
				media="(max-width: 767px)"
				sizes="107vw"
				srcSet={picture(`${name}-mobile`, "107vw").srcSet}
			/>
			<img
				alt=""
				className={styles.view}
				draggable={false}
				height={3143}
				loading="lazy"
				sizes={wide}
				width={6240}
				{...picture(name, wide)}
			/>
		</picture>
	);
}

/** The opening of the Märkische Projekt Bau website: a drawing, the shell and
 * the finished house from one viewpoint, with two edges between them. The
 * edges travel to their places once the picture is in view. From the first
 * touch on they belong to the visitor, and one pushes the other. */
export default function HouseStage() {
	const t = useTranslations("caseStudies.house");
	const stage = useRef<HTMLDivElement>(null);
	/** Where the visitor has put the edges. */
	const placed = useRef<[number, number] | null>(null);
	const drag = useRef<{ index: number; moved: boolean; x: number } | null>(
		null
	);

	useEffect(() => {
		const node = stage.current;
		if (!node) {
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					node.dataset.seen = "";
					observer.disconnect();
				}
			},
			{ threshold: 0.5 }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	/** The edges where they are to be seen right now, even on their way. */
	const edges = (node: HTMLElement): [number, number] => {
		const style = getComputedStyle(node);
		return [
			Number(style.getPropertyValue(EDGES[0])),
			Number(style.getPropertyValue(EDGES[1])),
		];
	};

	/** Put one edge at `x` in the window. It takes the other one along. */
	const move = (index: number, x: number) => {
		const node = stage.current;
		if (!node) {
			return;
		}
		const at = placed.current ?? edges(node);
		const { left, width } = node.getBoundingClientRect();
		const inside = Math.max(0, Math.min(window.innerWidth, x));
		const to = ((inside - left) / width) * 100;
		placed.current =
			index === 0 ? [to, Math.max(at[1], to)] : [Math.min(at[0], to), to];
		node.dataset.live = "";
		for (const [i, name] of EDGES.entries()) {
			node.style.setProperty(name, placed.current[i].toFixed(3));
		}
	};

	const follow = (index: number, x: number) => {
		const width = window.innerWidth;
		move(index, ((x - SIDE) / (width - 2 * SIDE)) * width);
	};

	const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0) {
			return;
		}
		const { left, width } = event.currentTarget.getBoundingClientRect();
		const [shell, built] = edges(event.currentTarget);
		const x = ((event.clientX - left) / width) * 100;
		// The edge whose handle it is, or the nearer one
		const handle = (event.target as Element).closest<HTMLElement>(
			"[data-edge]"
		);
		const nearer = x > (shell + built) / 2 ? 1 : 0;
		const index = handle ? Number(handle.dataset.edge) : nearer;
		drag.current = { index, moved: false, x: event.clientX };
		if (event.pointerType !== "touch") {
			event.currentTarget.setPointerCapture(event.pointerId);
			follow(index, event.clientX);
		}
	};

	const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const held = drag.current;
		if (!held || (!held.moved && Math.abs(event.clientX - held.x) < SLOP)) {
			return;
		}
		if (!held.moved) {
			held.moved = true;
			event.currentTarget.setPointerCapture(event.pointerId);
			event.currentTarget.dataset.drag = "";
		}
		follow(held.index, event.clientX);
	};

	const release = (event: PointerEvent<HTMLDivElement>) => {
		const held = drag.current;
		drag.current = null;
		delete event.currentTarget.dataset.drag;
		if (
			event.type === "pointerup" &&
			held &&
			!held.moved &&
			event.pointerType === "touch"
		) {
			follow(held.index, event.clientX);
		}
	};

	/** The keyboard counts in percent of the window. */
	const sync = (index: number) => (event: FocusEvent<HTMLInputElement>) => {
		const node = stage.current;
		if (node) {
			const { left, width } = node.getBoundingClientRect();
			const x = left + (edges(node)[index] / 100) * width;
			event.currentTarget.value = String((x / window.innerWidth) * 100);
		}
	};

	return (
		<div
			className={styles.stage}
			onPointerCancel={release}
			onPointerDown={onPointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={release}
			ref={stage}
		>
			<div className={styles.plan}>
				{/* biome-ignore lint/performance/noImgElement: a drawing needs no image optimization */}
				<img
					alt={t("alt")}
					draggable={false}
					height={3000}
					loading="lazy"
					src={`${PICTURES}/plan.svg`}
					width={5000}
				/>
				<span className={styles.name}>{t("plan")}</span>
			</div>
			<div className={styles.shell}>
				<View name="shell" />
				<span className={styles.name}>{t("shell")}</span>
			</div>
			<div className={styles.built}>
				<View name="house" />
				<span className={styles.name}>{t("built")}</span>
			</div>
			{[t("moveShell"), t("moveBuilt")].map((label, index) => (
				<div className={styles.edge} key={label}>
					<input
						aria-label={label}
						className="sr-only"
						defaultValue={50}
						max={100}
						min={0}
						onChange={(event) =>
							move(
								index,
								(event.currentTarget.valueAsNumber / 100) * window.innerWidth
							)
						}
						onFocus={sync(index)}
						type="range"
					/>
					<span className={styles.knob} data-edge={index}>
						<MoveHorizontal aria-hidden="true" className="size-5" />
					</span>
				</div>
			))}
		</div>
	);
}
