import Image from "next/image";

import { versioned } from "@/data/asset-version";
import "./hero-wall.css";

const shots = "/images/case-studies";
const campaign = "/images/campaign";

/** A picture and its width over its height. Every picture stands whole in its
 * row, so a row mixes shapes. */
interface Shot {
	ratio: number;
	src: string;
}
const page = (src: string): Shot => ({ ratio: 1.967, src });
const view = (src: string): Shot => ({ ratio: 1.6, src });
const art = (src: string): Shot => ({ ratio: 10 / 7, src });

/** The wall, row by row from the top. The third row is the middle one: Märkische
 * Projekt Bau, the AI artwork and screencurve stand there. The first and the
 * last row only show in two corners of the tilted wall. */
const rows = (lang: "de" | "en"): Shot[][] => {
	const de = lang === "de" ? "-de" : "";
	return [
		[
			view(`${shots}/relay/view-3.webp`),
			page(`${shots}/hyyve/hero${de}-v2.webp`),
			view(`${shots}/morrow/activity-v5.webp`),
			view(`${shots}/mp-bau-construction/house-section-${lang}.webp`),
			view(`${shots}/kernspan/assembly-v2.webp`),
		],
		[
			view(`${shots}/morrow/hero-v3.webp`),
			art("/images/home/wall/portal-pdf.webp"),
			view("/images/home/work/fz-v4.webp"),
			view(`${shots}/vellkeep/atlas${de}.webp`),
			view(`${shots}/keel/view-2.webp`),
			view(`${shots}/keel/hero-v2.webp`),
		],
		[
			view(`${shots}/relay/hero-v2.webp`),
			page(`${shots}/mp-bau-construction/site-hero-${lang}-v3.webp`),
			art(`${campaign}/memory.webp`),
			view(versioned(`/images/home/work/screencurve-player-3${de}.webp`)),
			page(`${shots}/morrow/hero-v5.webp`),
		],
		[
			view(`${shots}/von-platen-coaching/hero.webp`),
			view("/images/home/work/owl-v2.webp"),
			art(`${campaign}/booking.webp`),
			art(`${campaign}/orders-${lang}.webp`),
			view(`${shots}/kernspan/hero-v2.webp`),
			art("/images/home/wall/floor-plan.webp"),
		],
		[
			page(`${shots}/vellkeep/site.webp`),
			view(`${shots}/keel/view-1.webp`),
			page(`${shots}/vellkeep/decision.webp`),
			view(`${shots}/von-platen-coaching/view-2.webp`),
			view(`${shots}/ohyp-fintech/certificate-v3.webp`),
		],
	];
};

/** The work as one tilted wall. On arrival the rows slide into place from
 * alternating sides and stop. After that they move only while the visitor
 * scrolls. */
export default function HeroWall({
	label,
	locale,
}: {
	label: string;
	locale: string;
}) {
	return (
		<div aria-label={label} className="hw" role="img">
			<div className="hw-plane">
				{rows(locale === "de" ? "de" : "en").map((row, index) => (
					<div className="hw-row" key={row[0].src}>
						{row.map(({ ratio, src }) => (
							<div className="hw-tile" key={src} style={{ aspectRatio: ratio }}>
								<Image
									alt=""
									className="object-cover"
									fetchPriority={index === 2 ? "high" : "auto"}
									fill
									loading={index === 2 ? "eager" : "lazy"}
									quality={90}
									sizes={`(min-width: 1322px) ${Math.round(ratio * 204)}px, (min-width: 640px) ${Math.round(ratio * 16)}vw, ${Math.round(ratio * 30)}vw`}
									src={src}
								/>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}
