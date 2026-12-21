"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { SceneLayer, ScenePlayer } from "@/components/marketing/scene-player";
import WhenNear from "./when-near";

type Kind = "automate" | "launch" | "operate";
type Locale = "de" | "en";

const LaunchScene = dynamic(() => import("./launch-scene"), { ssr: false });
const OperateScene = dynamic(() => import("./operate-scene"), { ssr: false });
const AutomateScene = dynamic(() => import("./automate-scene"), { ssr: false });

const scenes: Record<Kind, (locale: Locale) => ReactNode> = {
	launch: (locale) => <LaunchScene locale={locale} />,
	operate: () => <OperateScene />,
	automate: () => <AutomateScene />,
};

/** A service card's live scene. Its opening frame stands in as a picture
 * until the scene has loaded, then gives way to it. */
export default function ServiceScene({
	kind,
	locale,
	priority = false,
	sizes = "(max-width: 1024px) 100vw, 400px",
}: {
	kind: Kind;
	priority?: boolean;
	sizes?: string;
	locale: Locale;
}) {
	const openings: Record<Kind, string> = {
		automate: "/images/home/services/automate.webp",
		launch: `/images/home/services/launch-${locale}-v2.webp`,
		operate: "/images/home/services/operate-v2.webp",
	};
	const opening = openings[kind];
	const names = useTranslations("scenes.names");
	return (
		<ScenePlayer
			className="absolute inset-0"
			mobile={kind === "launch" ? "once" : "still"}
		>
			<div
				aria-label={names(kind)}
				className="group/scene absolute inset-0"
				role="img"
			>
				<Image
					alt=""
					className="object-cover group-has-[.ss-stage]/scene:hidden"
					fill
					preload={priority}
					quality={90}
					sizes={sizes}
					src={opening}
				/>
				<SceneLayer>
					<WhenNear>{scenes[kind](locale)}</WhenNear>
				</SceneLayer>
			</div>
		</ScenePlayer>
	);
}
