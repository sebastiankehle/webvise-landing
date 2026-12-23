"use client";

import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import {
	Fragment,
	type ReactNode,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";

import { Playback } from "@/components/stageshow/kit/playback";
import { cn } from "@/lib/utils";

const button =
	"absolute z-20 flex size-8 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 backdrop-blur-sm transition-[opacity,background-color,scale] duration-200 ease-out hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95 group-has-[.scene-still]/player:hidden";

/**
 * Pause for anything that moves on its own for longer than 5 s (WCAG 2.2.2).
 * The work is the picture, so the button stays out of it: it shows while the
 * pointer is over the scene, on keyboard focus, and for as long as the scene
 * is paused. Paused, a stage shows its still and CSS animations hold where
 * they are; scenes that run on timers read `Playback` themselves. Play sets
 * looping CSS animations back to their start in place and mounts each
 * `SceneLayer` afresh, so a scene plays from its start while the text and
 * links around it stay mounted. The button sits top right; `controls` places
 * it elsewhere (false: none, for a card whose picture holds still). A host
 * whose scene sits inside a link wraps the link, so the button stays out of
 * it. On small or touch screens show the finished picture unless the
 * illustration has a short, self-contained sequence (`once`) or is a project's
 * preview, which plays everywhere (`full`). Without a pointer that hovers the
 * hidden button takes no taps.
 */
export function ScenePlayer({
	children,
	className,
	controls = "top-3 right-3",
	mobile = "still",
}: {
	children: ReactNode;
	className?: string;
	controls?: string | false;
	mobile?: "full" | "once" | "still";
}) {
	const t = useTranslations("scenes");
	const [manualPause, setManualPause] = useState(false);
	const [mode, setMode] = useState<"still" | "once" | "full">("still");
	useEffect(() => {
		const desktop = window.matchMedia("(min-width: 48rem) and (hover: hover)");
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			if (reduced.matches) {
				setMode("still");
				return;
			}
			setMode(desktop.matches ? "full" : mobile);
		};
		sync();
		desktop.addEventListener("change", sync);
		reduced.addEventListener("change", sync);
		return () => {
			desktop.removeEventListener("change", sync);
			reduced.removeEventListener("change", sync);
		};
	}, [mobile]);
	const paused = manualPause || mode === "still";
	const [run, setRun] = useState(0);
	const root = useRef<HTMLDivElement>(null);
	const play = () => {
		setManualPause(false);
		setRun((r) => r + 1);
		for (const animation of root.current?.getAnimations({ subtree: true }) ??
			[]) {
			if (
				animation instanceof CSSAnimation &&
				animation.effect?.getComputedTiming().iterations ===
					Number.POSITIVE_INFINITY
			) {
				animation.currentTime = 0;
			}
		}
	};
	return (
		<Playback.Provider value={{ paused, run, mode }}>
			<div
				className={cn("group/player relative", className)}
				data-scene-paused={paused || undefined}
				ref={root}
			>
				{children}
				{mode === "full" && controls !== false && (
					<button
						aria-label={paused ? t("play") : t("pause")}
						className={cn(
							button,
							manualPause
								? "opacity-100"
								: "opacity-0 focus-visible:opacity-100 group-hover/player:opacity-100 [@media(hover:none)]:pointer-events-none",
							controls
						)}
						onClick={paused ? play : () => setManualPause(true)}
						title={paused ? t("play") : t("pause")}
						type="button"
					>
						{paused ? (
							<Play aria-hidden className="size-3.5 fill-current" />
						) : (
							<Pause aria-hidden className="size-3.5 fill-current" />
						)}
					</button>
				)}
			</div>
		</Playback.Provider>
	);
}

/** A scene's moving layer: mounted afresh on Play, so a scene driven by
 * a script or timers plays from its start. Wrap only what moves; text and
 * links stay outside it. */
export function SceneLayer({ children }: { children: ReactNode }) {
	const { run } = useContext(Playback);
	return <Fragment key={run}>{children}</Fragment>;
}
