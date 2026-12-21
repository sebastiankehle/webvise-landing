"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

// Campaigns have their own header. The footer is shared on every route.
export function SiteNavigation({ children }: { children: ReactNode }) {
	const section = useSelectedLayoutSegment();
	return section === "lp" ? null : children;
}
