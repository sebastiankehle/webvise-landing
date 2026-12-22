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
		const cards = Array.from(el.children);
		const read = () => {
			// When just one quote fits, let its author follow the text instead of
			// reserving the height of the longest quote for every card.
			const first = cards[0];
			if (first && first.clientWidth > el.clientWidth * 0.9) {
				const stride =
					first.clientWidth + Number.parseFloat(getComputedStyle(el).columnGap);
				const current = cards[Math.round(el.scrollLeft / stride)];
				if (current) {
					el.style.setProperty("--voice-height", `${current.clientHeight}px`);
				}
			} else {
				el.style.removeProperty("--voice-height");
			}
			const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
			const start = el.scrollLeft < 8;
			setEnds((previous) =>
				previous.end === end && previous.start === start
					? previous
					: { end, start }
			);
		};
		const resize = new ResizeObserver(read);
		for (const card of cards) {
			resize.observe(card);
		}
		read();
		el.addEventListener("scroll", read, { passive: true });
		window.addEventListener("resize", read);
		return () => {
			resize.disconnect();
			el.removeEventListener("scroll", read);
			window.removeEventListener("resize", read);
		};
	}, []);

	// Use the card's exact snap position. Relative steps can skip a card
	// in WebKit when the last slide stops short of a full stride.
	const step = (direction: 1 | -1) => {
		const el = track.current;
		if (!el) {
			return;
		}
		const cards = Array.from(el.querySelectorAll<HTMLElement>(":scope > li"));
		const first = cards[0];
		if (!first) {
			return;
		}
		if (direction === -1) {
			cards.reverse();
		}
		const next = cards.find(
			(card) =>
				direction * (card.offsetLeft - first.offsetLeft - el.scrollLeft) > 8
		);
		if (next) {
			el.scrollTo({ left: next.offsetLeft - first.offsetLeft });
		}
	};

	return (
		<div>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="min-w-0 max-[23.75rem]:basis-full min-[23.75rem]:flex-1">
					{heading}
				</div>
				<div className="voice-step flex flex-none gap-2">
					<Button
						aria-label={previous}
						className="pointer-coarse:size-11"
						disabled={ends.start}
						onClick={() => step(-1)}
						size="icon-lg"
						variant="outline"
					>
						<ChevronLeft aria-hidden="true" />
					</Button>
					<Button
						aria-label={next}
						className="pointer-coarse:size-11"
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
				className="voice-track mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] motion-reduce:scroll-auto max-md:max-h-[calc(var(--voice-height)_+_0.5rem)] max-md:items-start max-md:overflow-y-hidden md:mt-10 [&::-webkit-scrollbar]:hidden"
				data-visible={visible}
				ref={track}
			>
				{children}
			</ul>
		</div>
	);
}
