"use client";

import { useContext, useEffect, useRef } from "react";

import { Playback } from "@/components/stageshow/kit/playback";
import { cn } from "@/lib/utils";

/** A recording as a silent loop over its still. It loads and plays only while
 * its frame is in view, holds while the scene around it is paused, and never
 * starts when a visitor has turned motion off. */
export default function Clip({
	className,
	src,
}: {
	className?: string;
	src: string;
}) {
	const ref = useRef<HTMLVideoElement>(null);
	const { paused } = useContext(Playback);
	useEffect(() => {
		const video = ref.current;
		if (
			!video ||
			paused ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}
		// React leaves the attribute out, and only a muted video may start itself
		video.muted = true;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				// A browser that saves power refuses: the still stays
				video.play().catch(() => undefined);
			} else {
				video.pause();
			}
		});
		observer.observe(video);
		return () => {
			observer.disconnect();
			video.pause();
		};
	}, [paused]);
	return (
		<video
			className={cn("absolute inset-0 size-full object-cover", className)}
			loop
			muted
			playsInline
			preload="none"
			ref={ref}
			src={src}
		/>
	);
}
