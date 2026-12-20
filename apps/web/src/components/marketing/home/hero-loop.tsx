"use client";

import { useContext, useEffect, useRef } from "react";
import { Playback } from "@/components/stageshow/kit/playback";
import { useReducedMotion } from "@/components/stageshow/kit/reduced-motion";
import { useInView } from "@/hooks/use-in-view";

/** The static image beneath stays visible until the first frame plays. */
export function HeroLoop() {
	const ref = useRef<HTMLVideoElement>(null);
	const { paused } = useContext(Playback);
	const reduced = useReducedMotion();
	const visible = useInView(ref);

	useEffect(() => {
		const video = ref.current;
		if (!video) {
			return;
		}
		if (paused || reduced || !visible) {
			video.pause();
		} else {
			video.play().catch(() => {
				// Low power mode can block playback. Keep the still.
			});
		}
	}, [paused, reduced, visible]);

	return (
		<video
			className="pointer-events-none absolute inset-0 size-full opacity-0 data-[playing]:opacity-100 motion-reduce:hidden"
			loop
			muted
			onPlaying={(event) => {
				event.currentTarget.dataset.playing = "";
			}}
			playsInline
			preload="none"
			ref={ref}
			src="/images/home/wall/integration.mp4"
		/>
	);
}
