import Image from "next/image";
import type { CSSProperties } from "react";

import "./page-scroll.css";

/** A website's page inside its frame, scrolled the way a visitor scrolls it:
 * a stretch at a time with a pause to read, a longer look at the end, then
 * back to the top. The pictures are 1440 wide, `height` is their height.
 * `wait` holds the start back a little, so cards side by side do not move in
 * step. */
export default function PageScroll({
	height,
	priority,
	sizes,
	src,
	wait,
}: {
	height: number;
	priority: boolean;
	sizes: string;
	src: string;
	wait: number;
}) {
	return (
		<span className="ps absolute inset-0 overflow-hidden">
			<span
				className="absolute inset-x-0 top-0 ps-page"
				style={
					{
						"--ps-wait": `${wait}s`,
						aspectRatio: `1440 / ${height}`,
					} as CSSProperties
				}
			>
				<Image
					alt=""
					className="object-cover"
					fill
					preload={priority}
					quality={85}
					sizes={sizes}
					src={`/images/home/work/pages/${src}.webp`}
				/>
			</span>
		</span>
	);
}
