import Image from "next/image";

import Clip from "./clip";

/** screencurve's website the way a visitor scrolls it, recorded from the live
 * site: the film strip lies down, draws its curve and sets four findings on the
 * format bible, then the page scrolls back up. The hero wall plays the same
 * file. A higher card shows more white above and below, never less of it. */
export default function ScScroll({
	locale,
	priority,
	sizes,
}: {
	locale: "de" | "en";
	priority: boolean;
	sizes: string;
}) {
	const clip = `/images/home/wall/clips/screencurve-${locale}`;
	return (
		<>
			<Image
				alt=""
				className="bg-white object-contain"
				fill
				preload={priority}
				quality={90}
				sizes={sizes}
				src={`${clip}.webp`}
			/>
			<Clip className="object-contain" src={`${clip}.mp4`} />
		</>
	);
}
