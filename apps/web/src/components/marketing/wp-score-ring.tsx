"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

// Lighthouse's own gauge: radius 56 in a 120 box.
const RING = 2 * Math.PI * 56;

export default function ScoreRing({
	large = false,
	score,
}: {
	large?: boolean;
	score: number;
}) {
	const count = useMotionValue(0);
	const rounded = useTransform(count, (v) => Math.round(v));

	useEffect(() => {
		const controls = animate(count, score, {
			duration: 1,
			ease: [0.16, 1, 0.3, 1],
		});
		return () => controls.stop();
	}, [count, score]);

	return (
		<>
			<svg
				aria-hidden="true"
				className="absolute inset-0 size-full -rotate-90"
				viewBox="0 0 120 120"
			>
				<circle cx="60" cy="60" fill="currentColor" fillOpacity="0.1" r="56" />
				<motion.circle
					animate={{ strokeDashoffset: RING - (RING * score) / 100 }}
					cx="60"
					cy="60"
					fill="none"
					initial={{ strokeDashoffset: RING }}
					r="56"
					stroke="currentColor"
					strokeDasharray={RING}
					strokeLinecap="round"
					strokeWidth="8"
					transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
				/>
			</svg>
			<motion.span
				className={cn(
					"font-display tabular-nums leading-none tracking-[-0.03em]",
					large ? "text-4xl" : "text-2xl sm:text-3xl"
				)}
			>
				{rounded}
			</motion.span>
		</>
	);
}
