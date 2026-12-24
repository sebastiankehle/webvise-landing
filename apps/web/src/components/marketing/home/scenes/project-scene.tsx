"use client";

import { FileText } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { type ReactNode, useRef } from "react";

import { PageWindow } from "@/components/marketing/page-shot";
import { SceneLayer } from "@/components/marketing/scene-player";
import { useInView } from "@/hooks/use-in-view";
import PageScroll from "./page-scroll";
import HyyveChange from "./project-hyyve";
import KernspanDamper from "./project-kernspan";
import MpbHouse from "./project-mpb-house";
import ScScroll from "./project-sc-scroll";
import type { ProjectSceneSlug } from "./project-scene-slugs";
import WhenNear from "./when-near";
import "./project-rb-archive.css";

type Locale = "de" | "en";

const KeelScene = dynamic(() => import("./project-keel"), { ssr: false });
const VellkeepCard = dynamic(
	() => import("./project-vellkeep").then((scene) => scene.VellkeepCard),
	{ ssr: false }
);

/** A card's picture. `live` scenes load after the page and get the opening
 * frame as a stand-in; `plain` ones are markup and render at once. `name`
 * (a key of scenes.names) is what a screen reader hears for a scene. */
interface Entry {
	live?: (locale: Locale) => ReactNode;
	name?: string;
	plain?: (
		opening: string,
		sizes: string,
		priority: boolean,
		locale: Locale
	) => ReactNode;
}

/** The project's website, scrolling through its frame, or with `framed` in a
 * window of its own. */
const site =
	(
		src: string | ((locale: Locale) => string),
		height: number,
		wait: number,
		framed = false
	): Entry["plain"] =>
	(_opening, sizes, priority, locale) => {
		const page = (
			<PageScroll
				height={height}
				priority={priority}
				sizes={sizes}
				src={typeof src === "string" ? src : src(locale)}
				wait={wait}
			/>
		);
		return framed ? <PageWindow>{page}</PageWindow> : page;
	};

const EXPOSE = {
	de: { kind: "Exposé im Hausdesign", time: "Idee bis Exposé" },
	en: { kind: "Exposé, in the house design", time: "Idea to exposé" },
};

/** What the research archive gives back: the exposé as a Word file. */
function Expose({ locale }: { locale: Locale }) {
	const t = EXPOSE[locale];
	return (
		<span className="rb-expose absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white p-3 text-[#14181c] text-sm leading-5 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)]">
			<span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e8f0fe] text-[#2b5fc7]">
				<FileText
					aria-hidden="true"
					className="size-[18px]"
					strokeWidth={1.6}
				/>
			</span>
			<span className="min-w-0">
				<span className="block font-medium">Exposé.docx</span>
				<span className="block truncate text-[#5b6269] text-xs">{t.kind}</span>
			</span>
			<span className="ml-auto text-right">
				<span className="block font-medium">&lt; 3 h</span>
				<span className="block text-[#5b6269] text-xs">{t.time}</span>
			</span>
		</span>
	);
}

const scenes: Record<ProjectSceneSlug, Entry> = {
	finanzierungszertifikat: { name: "site", plain: site("fz", 4096, 0.4) },
	hyyve: { name: "hyyveChange", plain: () => <HyyveChange /> },
	keel: {
		name: "keel",
		plain: (opening, sizes, priority) => (
			<>
				<Image
					alt=""
					className="object-cover object-left-top"
					fill
					preload={priority}
					sizes={sizes}
					src={opening}
				/>
				<WhenNear>
					<KeelScene />
				</WhenNear>
			</>
		),
	},
	kernspan: {
		name: "kernspan",
		plain: (_opening, sizes, priority) => (
			<KernspanDamper priority={priority} sizes={sizes} />
		),
	},
	"maerkische-projekt-bau": {
		name: "mpbHouse",
		plain: (_opening, sizes, priority) => (
			<MpbHouse priority={priority} sizes={sizes} />
		),
	},
	morrow: { name: "site", plain: site("morrow", 3388, 0.8, true) },
	"old-world-labs": { name: "site", plain: site("owl", 3675, 0) },
	"rautenberg-pitch-engine": {
		plain: (opening, sizes, priority, locale) => (
			<>
				<Image
					alt=""
					className="rb-archive object-cover"
					fill
					preload={priority}
					quality={90}
					sizes={sizes}
					src={opening}
				/>
				<Expose locale={locale} />
			</>
		),
	},
	relay: { name: "site", plain: site("relay", 3520, 0.4, true) },
	screencurve: {
		name: "scScroll",
		plain: (_opening, sizes, priority, locale) => (
			<ScScroll locale={locale} priority={priority} sizes={sizes} />
		),
	},
	vellkeep: {
		live: (locale) => <VellkeepCard locale={locale} />,
		name: "vellkeep",
	},
	"von-platen-coaching": {
		name: "site",
		plain: site("von-platen", 4590, 0.8, true),
	},
	webvise: {
		name: "site",
		plain: site((locale) => `webvise-${locale}`, 4200, 0, true),
	},
};

/** A project card's picture: its live scene, its own illustration or one of
 * its screens. `priority` loads the opening still at once, for a card above
 * the fold. Its CSS animations start when it comes into view and hold while it
 * is out of view. Outside a link the scene is an image with its name. Inside a
 * card link (`inLink`) it is hidden, so it stays out of the link's name; the
 * host puts a ProjectSceneDescription beside the link and points the link's
 * aria-describedby at it. */
export default function ProjectScene({
	inLink = false,
	opening,
	priority = false,
	sizes,
	slug,
}: {
	inLink?: boolean;
	opening: string;
	priority?: boolean;
	sizes: string;
	slug: ProjectSceneSlug;
}) {
	const locale: Locale = useLocale() === "de" ? "de" : "en";
	const names = useTranslations("scenes.names");
	const frame = useRef<HTMLDivElement>(null);
	const inView = useInView(frame, { threshold: 0.33 });
	const entry = scenes[slug];
	const scene = entry.plain ? (
		<SceneLayer>{entry.plain(opening, sizes, priority, locale)}</SceneLayer>
	) : (
		<div className="group/scene absolute inset-0">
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
				<WhenNear>{entry.live?.(locale)}</WhenNear>
			</SceneLayer>
		</div>
	);
	const shown = (
		<div
			className="absolute inset-0"
			data-scene-paused={!inView || undefined}
			ref={frame}
		>
			{scene}
		</div>
	);
	if (inLink) {
		return (
			<div aria-hidden="true" className="absolute inset-0">
				{shown}
			</div>
		);
	}
	return entry.name ? (
		<div aria-label={names(entry.name)} className="absolute inset-0" role="img">
			{shown}
		</div>
	) : (
		shown
	);
}

/** A card scene's name as the description of the card's link, by `id`. It
 * sits outside the link, so it stays out of the link's name, and is hidden,
 * so a screen reader reads it only as the link's description. Nothing for a
 * card without a scene (no `slug`). */
export function ProjectSceneDescription({
	id,
	slug,
}: {
	id: string;
	slug: ProjectSceneSlug | undefined;
}) {
	const names = useTranslations("scenes.names");
	if (!slug) {
		return null;
	}
	const name = scenes[slug].name;
	return (
		<span hidden id={id}>
			{name ? names(name) : null}
		</span>
	);
}
