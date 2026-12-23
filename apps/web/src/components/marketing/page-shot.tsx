import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";

/** A website's window on a ground of its own. It fills the frame it stands
 * in, whatever that frame's shape. */
export function PageWindow({ children }: { children: ReactNode }) {
	return (
		<span className="absolute inset-0 grid place-items-center bg-[#dce4ec] dark:bg-[#29323c]">
			<span className="relative aspect-page w-[88%] overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5">
				{children}
			</span>
		</span>
	);
}

/** The first screen of a website, all of it, in its window. */
export default function PageShot(
	image: Omit<ImageProps, "className" | "fill">
) {
	return (
		<PageWindow>
			<Image {...image} className="object-cover object-top" fill />
		</PageWindow>
	);
}
