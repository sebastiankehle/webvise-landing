"use client";

import { ExpandIcon, Loader2 } from "lucide-react";
import { type ReactNode, useState } from "react";
import { canPrefetch } from "@/lib/can-prefetch";

type Viewer = typeof import("./case-study-lightbox").default;

export function CaseStudyImageAction({
	alt,
	children,
	className,
	label,
	src,
}: {
	alt: string;
	children: ReactNode;
	className: string;
	label?: string;
	src?: string;
}) {
	const [Lightbox, setLightbox] = useState<Viewer>();
	const [open, setOpen] = useState(false);

	function load() {
		if (!Lightbox) {
			return import("./case-study-lightbox").then(({ default: viewer }) =>
				setLightbox(() => viewer)
			);
		}
	}
	function prepare() {
		if (canPrefetch()) {
			load()?.catch(() => undefined);
		}
	}
	function show() {
		setOpen(true);
		load()?.catch(() => {
			setOpen(false);
			if (src) {
				window.location.assign(src);
			}
		});
	}
	const busy = open && !Lightbox;
	return (
		<>
			<button
				aria-busy={busy || undefined}
				aria-label={label}
				className={className}
				disabled={!src || busy}
				onClick={show}
				onFocus={src ? prepare : undefined}
				onPointerDown={src ? prepare : undefined}
				onPointerEnter={src ? prepare : undefined}
				type="button"
			>
				{children}
				{src && (
					<span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-sm bg-background text-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-busy:opacity-100">
						{busy ? (
							<Loader2
								aria-hidden
								className="size-4 motion-safe:animate-spin"
							/>
						) : (
							<ExpandIcon aria-hidden className="size-4" strokeWidth={1.7} />
						)}
					</span>
				)}
			</button>
			{src && Lightbox && (
				<Lightbox alt={alt} onOpenChange={setOpen} open={open} src={src} />
			)}
		</>
	);
}
