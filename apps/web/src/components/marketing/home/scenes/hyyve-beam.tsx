"use client";

import { type ReactNode, type Ref, useRef } from "react";

import { AnimatedBeam } from "@/components/marketing/animated-beam";
import { cn } from "@/lib/utils";

import { HyyveMark, MARKS } from "./project-hyyve";

// hyyve knows which system holds which fact and sends the question there: a
// beam runs from the hive to each tool.
//
// Sizes follow the tile's height (cqh), capped at the original sizes from
// 400px up, so the column of five nodes fits a short tile on a phone.

function BeamNode({
	children,
	className,
	ref,
}: {
	children: ReactNode;
	className?: string;
	ref?: Ref<HTMLDivElement>;
}) {
	return (
		<div
			className={cn(
				"z-10 flex size-[min(2.75rem,11cqh)] items-center justify-center rounded-full bg-[#17181a] shadow-[0_0_22px_-10px_rgba(0,0,0,0.9)]",
				className
			)}
			ref={ref}
		>
			{children}
		</div>
	);
}

const TOOLS = MARKS.filter((mark) =>
	["linear", "jira", "github", "notion", "drive"].includes(mark.label)
);

export default function HyyveBeam() {
	const containerRef = useRef<HTMLDivElement>(null);
	const hubRef = useRef<HTMLDivElement>(null);
	const r0 = useRef<HTMLDivElement>(null);
	const r1 = useRef<HTMLDivElement>(null);
	const r2 = useRef<HTMLDivElement>(null);
	const r3 = useRef<HTMLDivElement>(null);
	const r4 = useRef<HTMLDivElement>(null);
	const refs = [r0, r1, r2, r3, r4];

	return (
		<div
			className="absolute inset-0 flex items-center justify-between bg-[#08090a] px-10 text-[#f2f3f5] [container-type:size] sm:px-16"
			ref={containerRef}
		>
			<div className="flex flex-col justify-center gap-[min(1.25rem,5cqh)]">
				{TOOLS.map((mark, i) => (
					<BeamNode key={mark.label} ref={refs[i]}>
						<svg
							aria-hidden="true"
							className="size-[min(1.25rem,5cqh)]"
							fill={mark.color}
							viewBox="0 0 24 24"
						>
							<path d={mark.path} />
						</svg>
					</BeamNode>
				))}
			</div>
			<BeamNode className="size-[min(4rem,16cqh)]" ref={hubRef}>
				<HyyveMark className="size-[min(2.25rem,9cqh)]" />
			</BeamNode>
			{refs.map((ref, i) => (
				<AnimatedBeam
					containerRef={containerRef}
					delay={i * 0.5}
					duration={3.5}
					fromRef={ref}
					gradientStartColor="#ffb333"
					gradientStopColor="#ffb333"
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed beam list
					key={i}
					pathColor="#3a3d42"
					pathOpacity={0.5}
					pathWidth={1.5}
					reverse
					toRef={hubRef}
				/>
			))}
		</div>
	);
}
