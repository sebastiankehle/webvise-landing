import Image from "next/image";

import { versioned } from "@/data/asset-version";
import "./project-sc-views.css";

/** screencurve in three views: its website, an episode's overview and its
 * dramaturgy. A higher card shows more white above and below, never less of
 * a view. */
export default function ScViews({
	locale,
	priority,
	sizes,
}: {
	locale: "de" | "en";
	priority: boolean;
	sizes: string;
}) {
	return [1, 2, 3].map((view) => (
		<Image
			alt=""
			className={`bg-white object-contain sp-${view}`}
			fill
			key={view}
			preload={priority && view === 1}
			quality={90}
			sizes={sizes}
			src={versioned(
				`/images/home/work/screencurve-view-${view}${locale === "de" ? "-de" : ""}.webp`
			)}
		/>
	));
}
