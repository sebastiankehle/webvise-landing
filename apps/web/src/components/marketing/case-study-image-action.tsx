"use client";

import { ExpandIcon, Loader2 } from "lucide-react";
import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";
import { canPrefetch } from "@/lib/can-prefetch";

type Viewer = typeof import("./case-study-lightbox").default;

interface Picture {
	alt: string;
	src: string;
}

const ViewerContext = createContext<{
	pending?: string;
	show: (picture: Picture) => void;
} | null>(null);

const loadViewer = () => import("./case-study-lightbox");

function prepare() {
	if (canPrefetch()) {
		loadViewer().catch(() => undefined);
	}
}

/** Hero and gallery share one selection, even while the viewer is downloading. */
export function CaseStudyViewer({ children }: { children: ReactNode }) {
	const [Lightbox, setLightbox] = useState<Viewer>();
	const [picture, setPicture] = useState<Picture>();
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!picture || Lightbox) {
			return;
		}
		let current = true;
		loadViewer().then(
			({ default: viewer }) => {
				if (current) {
					setLightbox(() => viewer);
				}
			},
			() => {
				if (current) {
					window.location.assign(picture.src);
				}
			}
		);
		return () => {
			current = false;
		};
	}, [picture, Lightbox]);

	function show(next: Picture) {
		setPicture(next);
		setOpen(true);
	}

	return (
		<ViewerContext.Provider
			value={{ pending: Lightbox ? undefined : picture?.src, show }}
		>
			{children}
			{picture && Lightbox && (
				<Lightbox {...picture} onOpenChange={setOpen} open={open} />
			)}
		</ViewerContext.Provider>
	);
}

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
	const viewer = useContext(ViewerContext);
	const busy = !!src && viewer?.pending === src;
	return (
		<button
			aria-busy={busy || undefined}
			aria-label={label}
			className={className}
			disabled={!src}
			onClick={src ? () => viewer?.show({ alt, src }) : undefined}
			onFocus={src ? prepare : undefined}
			onPointerDown={src ? prepare : undefined}
			onPointerEnter={src ? prepare : undefined}
			type="button"
		>
			{children}
			{src && (
				<span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-sm bg-background text-foreground opacity-0 pointer-coarse:opacity-100 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-busy:opacity-100">
					{busy ? (
						<Loader2 aria-hidden className="size-4 motion-safe:animate-spin" />
					) : (
						<ExpandIcon aria-hidden className="size-4" strokeWidth={1.7} />
					)}
				</span>
			)}
		</button>
	);
}
