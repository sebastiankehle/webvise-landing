"use client";

import { FileText } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { SceneLayer } from "@/components/marketing/scene-player";
import HyyveOrbit from "./project-hyyve";
import KernspanDamper from "./project-kernspan";
import MpbHouse from "./project-mpb-house";
import ScPlayer from "./project-sc-player";
import type { ProjectSceneSlug } from "./project-scene-slugs";
import WhenNear from "./when-near";

type Locale = "de" | "en";

const KeelScene = dynamic(() => import("./project-keel"), { ssr: false });
const VpScene = dynamic(() => import("./project-vp"), { ssr: false });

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

/** One of the project's own screens as a framed sheet, pinned top-left and
 * run off the right and the bottom, the way the scenes set their windows. */
function Sheet({
	sizes,
	src,
	priority,
}: {
	sizes: string;
	src: string;
	priority: boolean;
}) {
	return (
		<div className="absolute top-[10%] left-[7%] aspect-[16/10] w-[118%] overflow-hidden rounded-[10px] bg-card shadow-[0_0_0_1px_rgba(14,18,23,0.08),0_24px_48px_-24px_rgba(14,18,23,0.4)]">
			<Image
				alt=""
				className="object-cover object-left-top"
				fill
				preload={priority}
				sizes={sizes}
				src={src}
			/>
		</div>
	);
}

const sheet = (opening: string, sizes: string, priority: boolean) => (
	<Sheet priority={priority} sizes={sizes} src={opening} />
);

/** One picture over the whole frame. */
const picture = (opening: string, sizes: string, priority: boolean) => (
	<Image
		alt=""
		className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover/arrow:scale-[1.035] motion-safe:group-hover:scale-[1.035]"
		fill
		preload={priority}
		quality={90}
		sizes={sizes}
		src={opening}
	/>
);

const EXPOSE = {
	de: { kind: "Exposé im Hausdesign", time: "Idee bis Exposé" },
	en: { kind: "Exposé, in the house design", time: "Idea to exposé" },
};

/** What the research archive gives back: the exposé as a Word file. */
function Expose({ locale }: { locale: Locale }) {
	const t = EXPOSE[locale];
	return (
		<span className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white p-3 text-[#14181c] text-sm leading-5 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)]">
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
	finanzierungszertifikat: { plain: picture },
	hyyve: { name: "hyyveOrbit", plain: () => <HyyveOrbit /> },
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
	"old-world-labs": { plain: picture },
	"rautenberg-pitch-engine": {
		plain: (opening, sizes, priority, locale) => (
			<>
				{picture(opening, sizes, priority)}
				<Expose locale={locale} />
			</>
		),
	},
	relay: { plain: sheet },
	screencurve: {
		name: "scPlayer",
		plain: (_opening, sizes, priority, locale) => (
			<ScPlayer locale={locale} priority={priority} sizes={sizes} />
		),
	},
	vellkeep: { plain: picture },
	"von-platen-coaching": {
		live: (locale) => <VpScene locale={locale} />,
		name: "vp",
	},
};

/** A project card's picture: its live scene, its own illustration or one of
 * its screens. `priority` loads the opening still at once, for a card above
 * the fold. Outside a link the scene is an image with its name. Inside a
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
	const entry = scenes[slug];
	const shown = entry.plain ? (
		<SceneLayer>{entry.plain(opening, sizes, priority, locale)}</SceneLayer>
	) : (
		<div className="group/scene absolute inset-0">
			{/* Laid out like the stage, so the swap does not shift: as wide as
			    the frame up to twice the scenes' 400px design width, centred,
			    pinned to the top and run off the bottom */}
			<Image
				alt=""
				className="mx-auto max-w-[800px] object-cover object-top group-has-[.ss-stage]/scene:hidden"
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
