"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Caption } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export default function BlogShare({
	className,
	url,
	title,
	withBorder = true,
}: {
	className?: string;
	url: string;
	title: string;
	withBorder?: boolean;
}) {
	const t = useTranslations("blog");
	const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
	const copied = state === "copied";
	const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

	useEffect(
		() => () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
		},
		[]
	);

	const copyLink = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(url);
			setState("copied");
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
			timerRef.current = setTimeout(() => setState("idle"), 2000);
		} catch {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
			setState("manual");
		}
	}, [url]);

	return (
		<div
			className={cn(
				"flex flex-wrap items-start gap-x-8 gap-y-4",
				withBorder && "border-border/40 border-t pt-6",
				className
			)}
		>
			<div className="min-w-0">
				<Caption className="block">{t("shareArticle")}</Caption>
				<div className="mt-1 flex flex-wrap items-center gap-1.5">
					<Button
						aria-label={t("shareOnX")}
						className="pointer-coarse:size-11 border-0 hover:border-0 hover:bg-transparent"
						onClick={() =>
							window.open(
								`https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
								"_blank",
								"noopener,noreferrer"
							)
						}
						size="icon"
						type="button"
						variant="ghost"
					>
						<svg
							aria-hidden="true"
							className="h-3.5 w-3.5 fill-current"
							focusable="false"
							viewBox="0 0 24 24"
						>
							<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
						</svg>
					</Button>
					<Button
						aria-label={t("shareOnLinkedIn")}
						className="pointer-coarse:size-11 border-0 hover:border-0 hover:bg-transparent"
						onClick={() =>
							window.open(
								`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
								"_blank",
								"noopener,noreferrer"
							)
						}
						size="icon"
						type="button"
						variant="ghost"
					>
						<svg
							aria-hidden="true"
							className="h-3.5 w-3.5 fill-current"
							focusable="false"
							viewBox="0 0 24 24"
						>
							<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
						</svg>
					</Button>
					<Button
						aria-label={t("copyLink")}
						className="pointer-coarse:min-h-11"
						onClick={copyLink}
						size="sm"
						type="button"
						variant="outline"
					>
						{copied ? (
							<Check className="fade-in zoom-in-50 h-3.5 w-3.5 animate-in duration-150 motion-reduce:animate-none" />
						) : (
							<Copy className="fade-in zoom-in-50 h-3.5 w-3.5 animate-in duration-150 motion-reduce:animate-none" />
						)}
						<Caption
							className="fade-in animate-in text-current duration-150 motion-reduce:animate-none"
							key={copied ? "copied" : "copy"}
						>
							{copied ? t("linkCopied") : t("copyLink")}
						</Caption>
					</Button>
				</div>
				<div className="text-sm" role="status">
					{copied && <span className="sr-only">{t("linkCopied")}</span>}
					{state === "manual" && (
						<p className="mt-2 max-w-[32ch]">
							{t("copyManually")}
							<span className="mt-1 block select-all text-foreground [overflow-wrap:anywhere]">
								{url}
							</span>
						</p>
					)}
				</div>
			</div>
		</div>
	);
}
