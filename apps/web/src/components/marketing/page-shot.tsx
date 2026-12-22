import Image, { type ImageProps } from "next/image";

/** The first screen of a website, all of it, as a window on a ground of its
 * own. It fills the frame it stands in, whatever that frame's shape. */
export default function PageShot(
	image: Omit<ImageProps, "className" | "fill">
) {
	return (
		<span className="absolute inset-0 grid place-items-center bg-[#dce4ec] dark:bg-[#29323c]">
			<span className="relative aspect-page w-[88%] overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5">
				<Image {...image} className="object-cover object-top" fill />
			</span>
		</span>
	);
}
