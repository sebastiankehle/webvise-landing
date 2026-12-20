"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";

/** Client quotes as a row that slides: swipe or scroll it, or step through
 * with the two buttons. A button rests once its end is reached. */
export function QuoteSlider({
	children,
	heading,
	next,
	previous,
}: {
	children: ReactNode;
	heading: ReactNode;
	next: string;
	previous: string;
}) {
	const track = useRef<HTMLUListElement>(null);
	const visible = useInView(track);
	const [ends, setEnds] = useState({ end: false, start: true });

	useEffect(() => {
		const el = track.current;
		if (!el) {
			return;
		}
		const read = () => {
			const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
			const start = el.scrollLeft < 8;
			setEnds((previous) =>
				previous.end === end && previous.start === start
					? previous
					: { end, start }
			);
		};
		read();
		el.addEventListener("scroll", read, { passive: true });
		window.addEventListener("resize", read);
		return () => {
			el.removeEventListener("scroll", read);
			window.removeEventListener("resize", read);
		};
	}, []);

	// One card further; the track's own scroll behaviour decides the motion.
	const step = (direction: 1 | -1) => {
		const el = track.current;
		const card = el?.firstElementChild;
		if (!(el && card)) {
			return;
		}
		const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
		el.scrollBy({
			left: direction * (card.getBoundingClientRect().width + gap),
		});
	};

	return (
		<div>
			<div className="flex items-center justify-between gap-3">
				<div className="min-w-0">{heading}</div>
				<div className="voice-step flex flex-none gap-2">
					<Button
						aria-label={previous}
						disabled={ends.start}
						onClick={() => step(-1)}
						size="icon-lg"
						variant="outline"
					>
						<ChevronLeft aria-hidden="true" />
					</Button>
					<Button
						aria-label={next}
						disabled={ends.end}
						onClick={() => step(1)}
						size="icon-lg"
						variant="outline"
					>
						<ChevronRight aria-hidden="true" />
					</Button>
				</div>
			</div>
			<ul
				className="voice-track mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] motion-reduce:scroll-auto md:mt-10 [&::-webkit-scrollbar]:hidden"
				data-visible={visible}
				ref={track}
			>
				{children}
			</ul>
		</div>
	);
}
