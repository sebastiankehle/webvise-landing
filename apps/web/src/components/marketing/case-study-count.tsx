"use client";

import { useLocale } from "next-intl";
import { useEffect, useMemo, useRef } from "react";

const numericValue = /^(\d+)(\+|\s?%)?$/;

export default function CaseStudyCount({ value }: { value: string }) {
	const locale = useLocale();
	const formatter = useMemo(() => new Intl.NumberFormat(locale), [locale]);
	const match = numericValue.exec(value);
	const target = Number(match?.[1]);
	const ref = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const node = ref.current;
		if (
			!(node && Number.isFinite(target)) ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}
		const start = performance.now();
		let frame: number;
		const tick = (now: number) => {
			const progress = Math.min(1, Math.max(0, now - start) / 650);
			node.textContent = formatter.format(
				Math.round(target * (1 - (1 - progress) ** 3))
			);
			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			}
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [formatter, target]);
	if (!match) {
		return value;
	}

	return (
		<>
			<span className="tabular-nums" data-count={target} ref={ref}>
				{formatter.format(target)}
			</span>
			{match[2]}
		</>
	);
}
