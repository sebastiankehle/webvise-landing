"use client";

import dynamic from "next/dynamic";
import { type ReactNode, useEffect, useRef, useState } from "react";

import HyyveOrbit from "./scenes/project-hyyve";

const AutomateScene = dynamic(() => import("./scenes/automate-scene"), {
	ssr: false,
});
const KeelScene = dynamic(() => import("./scenes/project-keel"), {
	ssr: false,
});
const MpbScene = dynamic(() => import("./scenes/project-mpb"), { ssr: false });
const RbScene = dynamic(() => import("./scenes/project-rb"), { ssr: false });
const SummaryScene = dynamic(() => import("./scenes/case-fz-summary"), {
	ssr: false,
});
const VellkeepCard = dynamic(
	() => import("./scenes/project-vellkeep").then((scene) => scene.VellkeepCard),
	{ ssr: false }
);

const scenes = {
	automate: () => <AutomateScene />,
	keel: () => <KeelScene />,
	mpb: () => <MpbScene />,
	orbit: () => <HyyveOrbit />,
	rb: (locale) => <RbScene locale={locale} />,
	summary: () => <SummaryScene />,
	vk: (locale) => <VellkeepCard locale={locale} />,
} satisfies Record<string, (locale: "de" | "en") => ReactNode>;

export type WallSceneName = keyof typeof scenes;

/** A workflow as a silent loop over its still. It plays only while its frame
 * is on the stage, and never when a visitor has turned motion off. */
export function WallClip({ src }: { src: string }) {
	const ref = useRef<HTMLVideoElement>(null);
	useEffect(() => {
		const video = ref.current;
		if (
			!video ||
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
		return () => observer.disconnect();
	}, []);
	return (
		<video
			className="absolute inset-0 size-full object-cover"
			loop
			muted
			playsInline
			preload="none"
			ref={ref}
			src={src}
		/>
	);
}

/** A project's live scene over its still. It mounts when its frame first comes
 * onto the stage. Phones and visitors without motion keep the still. */
export function WallScene({
	lang,
	name,
}: {
	lang: "de" | "en";
	name: WallSceneName;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const [on, setOn] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (
			!(
				el &&
				window.matchMedia(
					"(min-width: 48rem) and (prefers-reduced-motion: no-preference)"
				).matches
			)
		) {
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setOn(true);
				observer.disconnect();
			}
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return (
		<span className="absolute inset-0" ref={ref}>
			{on && scenes[name](lang)}
		</span>
	);
}
