"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { type PointerEvent, useEffect, useRef } from "react";

import HouseGrip from "@/components/marketing/house-grip";
import "./project-mpb-house.css";

const PICTURES = "/images/case-studies/mp-bau-construction/hero";
const VIEWS = [
	{ name: "plan", file: "tile-plan" },
	{ name: "shell", file: "tile-shell" },
	{ name: "built", file: "tile-house" },
] as const;
/** The two edges, in percent of the card's width. */
const EDGES = ["--mh-shell", "--mh-built"] as const;
/** From this distance on it is a drag, not a click on the card. */
const SLOP = 4;

/** The slider from the Märkische Projekt Bau website as a card: a drawing, the
 * shell and the finished house from one viewpoint, with two edges between
 * them. Once in view the edges travel to their places, then tour the three
 * views. Each handle can be dragged, which ends the tour, and one edge pushes
 * the other. A click still opens the project;
 * its page has the same slider for the keyboard. */
export default function MpbHouse({
	priority,
	sizes,
}: {
	priority: boolean;
	sizes: string;
}) {
	const t = useTranslations("caseStudies.house");
	const root = useRef<HTMLDivElement>(null);
	const start = useRef(0);
	const dragged = useRef(false);

	useEffect(() => {
		const node = root.current;
		if (!node) {
			return;
		}
		// Letting go of a handle is not a click on the card's link
		const onClick = (event: MouseEvent) => {
			if (dragged.current) {
				dragged.current = false;
				event.preventDefault();
				event.stopPropagation();
			}
		};
		node.addEventListener("click", onClick, true);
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
		return () => {
			node.removeEventListener("click", onClick, true);
			observer.disconnect();
		};
	}, []);

	const onPointerDown = (event: PointerEvent<HTMLSpanElement>) => {
		if (event.button === 0) {
			start.current = event.clientX;
			dragged.current = false;
			event.currentTarget.setPointerCapture(event.pointerId);
		}
	};

	const onPointerMove =
		(index: number) => (event: PointerEvent<HTMLSpanElement>) => {
			const node = root.current;
			if (
				!(node && event.currentTarget.hasPointerCapture(event.pointerId)) ||
				(!dragged.current && Math.abs(event.clientX - start.current) < SLOP)
			) {
				return;
			}
			const style = getComputedStyle(node);
			const at = EDGES.map((name) => Number(style.getPropertyValue(name)));
			const { left, width } = node.getBoundingClientRect();
			const to = ((event.clientX - left) / width) * 100;
			at[index] = Math.max(0, Math.min(100, to));
			at[1 - index] =
				index === 0 ? Math.max(at[0], at[1]) : Math.min(at[0], at[1]);
			dragged.current = true;
			node.dataset.live = "";
			for (const [i, name] of EDGES.entries()) {
				node.style.setProperty(name, at[i].toFixed(2));
			}
		};

	return (
		<div className="mh" ref={root}>
			{VIEWS.map(({ file, name }) => (
				<div className={`mh-view mh-${name}`} key={name}>
					<Image
						alt=""
						className="object-cover"
						draggable={false}
						fill
						preload={priority && name === "plan"}
						quality={90}
						sizes={sizes}
						src={`${PICTURES}/${file}.webp`}
					/>
					<span className="mh-name">{t(name)}</span>
				</div>
			))}
			{EDGES.map((edge, index) => (
				<HouseGrip
					className="mh-knob"
					key={edge}
					// Otherwise the browser would drag the card's link itself
					onMouseDown={(event) => event.preventDefault()}
					onPointerDown={onPointerDown}
					onPointerMove={onPointerMove(index)}
					second={index === 1}
				/>
			))}
		</div>
	);
}
