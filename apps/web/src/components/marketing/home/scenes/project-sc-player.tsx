import Image from "next/image";

import { versioned } from "@/data/asset-version";
import "./project-sc-player.css";

/** screencurve's player on its own website. It moves on through three claims,
 * each with its timecode and the frame it stands on. A higher card shows more
 * white above and below, never less of the player. */
export default function ScPlayer({
	locale,
	priority,
	sizes,
}: {
	locale: "de" | "en";
	priority: boolean;
	sizes: string;
}) {
	return [1, 2, 3].map((claim) => (
		<Image
			alt=""
			className={`bg-white object-contain sp-${claim}`}
			fill
			key={claim}
			preload={priority && claim === 1}
			quality={90}
			sizes={sizes}
			src={versioned(
				`/images/home/work/screencurve-player-${claim}${locale === "de" ? "-de" : ""}.webp`
			)}
		/>
	));
}
