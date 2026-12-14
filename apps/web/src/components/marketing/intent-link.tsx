"use client";

import { type ComponentProps, useState } from "react";
import { Link } from "@/i18n/navigation";
import { canPrefetch } from "@/lib/can-prefetch";

/** Secondary destinations would otherwise load whole route trees on sight. */
export function IntentLink({
	children,
	...props
}: ComponentProps<typeof Link>) {
	const [ready, setReady] = useState(false);
	function prepare() {
		if (canPrefetch()) {
			setReady(true);
		}
	}
	return (
		<Link
			{...props}
			onFocus={prepare}
			onPointerDown={prepare}
			onPointerEnter={prepare}
			prefetch={ready ? null : false}
		>
			{children}
		</Link>
	);
}
