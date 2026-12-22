import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import styles from "./house-grip.module.css";

/** The handle on an edge between two views of the house. Where two of them
 * meet, each ends at the seam between them, and two circles become one with
 * two halves. The style sheet around it sets `--apart`, their distance. */
export default function HouseGrip({
	className,
	second,
	...props
}: ComponentProps<"span"> & { second: boolean }) {
	return (
		<span
			className={cn(styles.grip, second && styles.second, className)}
			{...props}
		>
			<svg aria-hidden="true" viewBox="0 0 44 44">
				<path d="M22 22h-8.3m3.3-3.3L13.7 22l3.3 3.3" />
				<path d="M22 22h8.3m-3.3-3.3 3.3 3.3-3.3 3.3" />
			</svg>
		</span>
	);
}
