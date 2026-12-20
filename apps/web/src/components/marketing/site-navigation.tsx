"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

// Keep the campaign's only action on the requested offer. The rest of
// the marketing site keeps its full menu, calendar banner and chat.
export function SiteNavigation({ children }: { children: ReactNode }) {
	const section = useSelectedLayoutSegment();
	return section === "lp" ? null : children;
}
