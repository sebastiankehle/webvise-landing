"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const COPIED_MS = 1600;

/** A colour value that copies itself on click. The press scales to 0.97 in
 * 150 ms, as the site's buttons do, and the icon turns into a check. */
export function CopyValue({
	copiedLabel,
	manualLabel,
	copyLabel,
	tone,
	value,
}: {
	copiedLabel: string;
	manualLabel: string;
	copyLabel: string;
	/** Which ground the value sits on, for the hover tint. */
	tone: "light" | "dark";
	value: string;
}) {
	const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
	const copied = state === "copied";
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	async function copy() {
		clearTimeout(timer.current);
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			setState("manual");
			return;
		}
		setState("copied");
		timer.current = setTimeout(() => setState("idle"), COPIED_MS);
	}

	return (
		<div>
			<button
				aria-label={`${copyLabel}: ${value}`}
				className={cn(
					"-mx-2 flex pointer-coarse:min-h-11 items-center gap-2 rounded-sm px-2 py-1 text-left text-sm outline-none transition-[background-color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-current active:scale-[0.97]",
					tone === "dark" ? "hover:bg-white/10" : "hover:bg-black/[0.06]"
				)}
				onClick={copy}
				type="button"
			>
				<span className="select-none [overflow-wrap:anywhere]">{value}</span>
				{/* Both icons share one cell and cross-fade, so the swap never jumps */}
				<span aria-hidden="true" className="grid size-3.5 shrink-0">
					<Copy
						className={cn(
							"col-start-1 row-start-1 size-3.5 transition-[opacity,scale] duration-150 ease-out",
							copied ? "scale-[0.8] opacity-0" : "opacity-60"
						)}
					/>
					<Check
						className={cn(
							"col-start-1 row-start-1 size-3.5 transition-[opacity,scale] duration-150 ease-out",
							copied ? "opacity-100" : "scale-[0.8] opacity-0"
						)}
					/>
				</span>
			</button>
			<div role="status">
				{copied && <span className="sr-only">{copiedLabel}</span>}
				{state === "manual" && (
					<p className="text-sm">
						{manualLabel}{" "}
						<span className="block select-all font-medium [overflow-wrap:anywhere]">
							{value}
						</span>
					</p>
				)}
			</div>
		</div>
	);
}
