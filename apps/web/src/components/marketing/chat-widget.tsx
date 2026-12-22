"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, Send, X } from "lucide-react";
import {
	AnimatePresence,
	MotionConfig,
	motion,
	useReducedMotion,
} from "motion/react";
import { useTranslations } from "next-intl";
import {
	lazy,
	type ReactNode,
	Suspense,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";

import { Mark } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Body, Caption, inlineLinkClassName } from "@/components/ui/typography";
import { loadedPostHog } from "@/lib/posthog-client";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const loadMarkdown = () => import("streamdown");
function PlainText({ children }: { children?: ReactNode }) {
	return <span className="whitespace-pre-wrap">{children}</span>;
}
const Streamdown = lazy(async () => {
	const markdown = await loadMarkdown().catch(() => null);
	return { default: markdown?.Streamdown ?? PlainText };
});

function ChatLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
	const isExternal =
		props.href?.startsWith("http") || props.href?.startsWith("mailto:");
	return (
		<a
			{...props}
			className={inlineLinkClassName}
			{...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
		/>
	);
}

const suggestedQuestionKeys = ["services", "mvp", "stack", "timeline"];

function useIsMobile() {
	const [mobile, setMobile] = useState(() => window.innerWidth < 1024);
	useEffect(() => {
		const check = () => setMobile(window.innerWidth < 1024);
		check();
		window.addEventListener("resize", check);
		return () => window.removeEventListener("resize", check);
	}, []);
	return mobile;
}

export default function ChatWidget({
	defaultOpen = false,
}: {
	defaultOpen?: boolean;
}) {
	const t = useTranslations("chatWidget");
	const [open, setOpen] = useState(defaultOpen);
	const [input, setInput] = useState("");
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const titleId = useId();
	const isMobile = useIsMobile();
	const reduce = useReducedMotion();

	const { messages, sendMessage, status } = useChat({
		transport: new DefaultChatTransport({
			api: "/api/ai/chat",
			headers: (): Record<string, string> => {
				const posthog = loadedPostHog();
				if (posthog && !posthog.has_opted_out_capturing()) {
					return { "X-POSTHOG-DISTINCT-ID": posthog.get_distinct_id() };
				}
				return {};
			},
		}),
	});

	const isStreaming = status === "streaming";
	const isThinking = status === "submitted";

	// biome-ignore lint/correctness/useExhaustiveDependencies: deps are intentional scroll triggers
	useEffect(() => {
		if (messages.length) {
			messagesEndRef.current?.scrollIntoView({
				behavior: reduce ? "instant" : "smooth",
			});
		}
	}, [messages.length, isStreaming, isThinking, reduce]);

	useEffect(() => {
		if (open) {
			const target = isMobile ? panelRef : inputRef;
			target.current?.focus({ preventScroll: true });
		}
	}, [open, isMobile]);

	// biome-ignore lint/correctness/useExhaustiveDependencies: runs once on mount
	useEffect(() => {
		if (defaultOpen) {
			track("chat_opened");
		}
	}, []);

	const closeChat = useCallback(() => {
		setOpen(false);
		window.requestAnimationFrame(() => {
			triggerRef.current?.focus({ preventScroll: true });
		});
	}, []);

	useEffect(() => {
		if (!open) {
			return;
		}

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Tab" && panelRef.current) {
				const controls = Array.from(
					panelRef.current.querySelectorAll<HTMLElement>(
						"button:not(:disabled), input, a[href]"
					)
				);
				const first = controls[0];
				const last = controls.at(-1);
				if (
					event.shiftKey &&
					(document.activeElement === first ||
						document.activeElement === panelRef.current)
				) {
					event.preventDefault();
					last?.focus();
				} else if (!event.shiftKey && document.activeElement === last) {
					event.preventDefault();
					first?.focus();
				}
			}
			if (event.key === "Escape") {
				closeChat();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [closeChat, open]);

	useEffect(() => {
		if (!(open && isMobile)) {
			return;
		}
		const scrollY = window.scrollY;
		document.body.style.position = "fixed";
		document.body.style.top = `-${scrollY}px`;
		document.body.style.left = "0";
		document.body.style.right = "0";
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.position = "";
			document.body.style.top = "";
			document.body.style.left = "";
			document.body.style.right = "";
			document.body.style.overflow = "";
			// The page sets scroll-behavior: smooth; restore instantly so it
			// does not visibly scroll back down from the top.
			window.scrollTo({ top: scrollY, behavior: "instant" });
		};
	}, [open, isMobile]);

	const syncViewport = useCallback(() => {
		const el = panelRef.current;
		if (!(el && isMobile)) {
			return;
		}
		const vv = window.visualViewport;
		if (!vv) {
			return;
		}
		el.style.height = `${vv.height}px`;
		el.style.top = `${vv.offsetTop}px`;
	}, [isMobile]);

	useEffect(() => {
		if (!(open && isMobile)) {
			return;
		}
		const vv = window.visualViewport;
		if (!vv) {
			return;
		}
		const panel = panelRef.current;
		syncViewport();
		vv.addEventListener("resize", syncViewport);
		vv.addEventListener("scroll", syncViewport);
		return () => {
			vv.removeEventListener("resize", syncViewport);
			vv.removeEventListener("scroll", syncViewport);
			panel?.style.removeProperty("top");
			panel?.style.removeProperty("height");
		};
	}, [open, isMobile, syncViewport]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const text = input.trim();
		if (!text || isStreaming || isThinking) {
			return;
		}
		track("chat_message_sent");
		sendMessage({ text });
		setInput("");
	};

	const handleSuggestion = (question: string) => {
		loadMarkdown().catch(() => undefined);
		track("chat_suggestion_clicked", { question });
		sendMessage({ text: question });
	};

	return (
		<MotionConfig reducedMotion="user">
			<AnimatePresence>
				{open && (
					<motion.div
						animate={{ opacity: 1, y: 0, scale: 1 }}
						aria-labelledby={titleId}
						aria-modal="true"
						className={cn(
							"fixed z-50 flex flex-col overflow-hidden bg-card shadow-[0_0_0_1px_rgba(14,18,23,0.08),0_32px_64px_-24px_rgba(14,18,23,0.4),0_12px_24px_-16px_rgba(14,18,23,0.2)] outline-none lg:rounded-[20px] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)]",
							"inset-0 h-dvh",
							"lg:inset-auto lg:right-6 lg:bottom-24 lg:h-[min(560px,80svh)] lg:w-[400px]"
						)}
						data-ai-disclosure="direct-interaction"
						data-ai-system="chatbot"
						data-marketing-floating="true"
						exit={{ opacity: 0, y: 12, scale: 0.97 }}
						id="webvise-chat-widget"
						initial={{ opacity: 0, y: 12, scale: 0.97 }}
						ref={panelRef}
						role="dialog"
						tabIndex={-1}
						transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
					>
						<div className="flex shrink-0 items-center justify-between border-foreground/[0.07] border-b px-5 py-2 lg:py-4">
							<div className="flex items-center gap-2.5">
								<Mark className="w-6 shrink-0" />
								<div>
									<Body
										className="font-medium text-sm leading-none"
										id={titleId}
									>
										{t("title")}
									</Body>
									<Caption className="mt-0.5 block">{t("subtitle")}</Caption>
								</div>
							</div>
							<Button
								aria-label={t("close")}
								className="size-11"
								onClick={closeChat}
								size="icon"
								type="button"
								variant="ghost"
							>
								<X className="h-4 w-4" />
							</Button>
						</div>

						<div
							className="shrink-0 border-foreground/[0.07] border-b bg-foreground/[0.025] px-5 py-2"
							data-ai-disclosure="true"
							role="note"
						>
							<Caption className="block text-center text-foreground/75 leading-snug">
								{t("disclosure")}
							</Caption>
						</div>

						<div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4 [overflow-wrap:anywhere]">
							{messages.length === 0 ? (
								<div className="flex min-h-full flex-col justify-end gap-3">
									<Caption className="text-center">{t("intro")}</Caption>
									<div className="flex flex-wrap justify-center gap-1.5">
										{suggestedQuestionKeys.map((key) => {
											const question = t(`suggestions.${key}`);

											return (
												<Button
													className="h-auto min-h-11 max-w-full whitespace-normal px-3 py-2 text-sm leading-5"
													key={key}
													onClick={() => handleSuggestion(question)}
													size="xs"
													type="button"
													variant="outline"
												>
													{question}
												</Button>
											);
										})}
									</div>
								</div>
							) : (
								messages.map((message) => (
									<motion.div
										animate={{ opacity: 1, y: 0 }}
										className={cn(
											"max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-sm leading-6",
											message.role === "user"
												? "ml-auto rounded-br-[4px] bg-foreground text-background"
												: "mr-auto rounded-bl-[4px] bg-foreground/[0.05]"
										)}
										initial={{ opacity: 0, y: 8 }}
										key={message.id}
										transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
									>
										{message.parts?.map((part) => {
											if (part.type === "text") {
												return (
													<Suspense fallback={part.text} key={part.text}>
														<Streamdown
															components={{ a: ChatLink }}
															isAnimating={
																isStreaming && message.role === "assistant"
															}
														>
															{part.text}
														</Streamdown>
													</Suspense>
												);
											}
											return null;
										})}
									</motion.div>
								))
							)}
							{isThinking && (
								<div className="mr-auto flex items-center gap-1.5 rounded-[14px] rounded-bl-[4px] bg-foreground/[0.05] px-3.5 py-3">
									<span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 motion-safe:animate-pulse" />
									<span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 [animation-delay:150ms] motion-safe:animate-pulse" />
									<span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 [animation-delay:300ms] motion-safe:animate-pulse" />
								</div>
							)}
							{status === "error" && (
								<Caption className="mr-auto" role="alert">
									{t("error")}
								</Caption>
							)}
							<div ref={messagesEndRef} />
						</div>

						<form
							autoComplete="off"
							className="flex shrink-0 items-center gap-2 border-foreground/[0.07] border-t px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
							onSubmit={handleSubmit}
						>
							<Input
								aria-label={t("placeholder")}
								autoCapitalize="off"
								autoComplete="off"
								autoCorrect="off"
								className="h-11 flex-1 bg-transparent px-3 dark:bg-transparent"
								data-1p-ignore="true"
								data-form-type="other"
								data-lpignore="true"
								enterKeyHint="send"
								name={`msg-${Date.now()}`}
								onChange={(e) => {
									if (!input && e.target.value) {
										loadMarkdown().catch(() => undefined);
									}
									setInput(e.target.value);
								}}
								placeholder={t("placeholder")}
								ref={inputRef}
								spellCheck={false}
								type="search"
								value={input}
							/>
							<Button
								aria-label={t("send")}
								className="size-11"
								disabled={!input.trim() || isStreaming || isThinking}
								size="icon"
								type="submit"
								variant="brand"
							>
								<Send className="h-3.5 w-3.5" />
							</Button>
						</form>
					</motion.div>
				)}
			</AnimatePresence>

			<Button
				aria-controls="webvise-chat-widget"
				aria-expanded={open}
				aria-label={open ? t("close") : t("open")}
				className={cn(
					"fixed right-6 bottom-6 z-40 size-13 rounded-full shadow-[0_12px_28px_-10px_rgba(14,18,23,0.6)] [html[data-launcher-aside]_&]:pointer-events-none [html[data-launcher-aside]_&]:opacity-0",
					open && "max-lg:hidden"
				)}
				data-chat-launcher
				data-marketing-floating="true"
				nativeButton
				onClick={() => {
					const next = !open;
					setOpen(next);
					if (next) {
						track("chat_opened");
					}
				}}
				ref={triggerRef}
				render={<motion.button />}
				size="icon-lg"
				type="button"
				variant="brand"
			>
				<AnimatePresence mode="wait">
					{open ? (
						<motion.span
							animate={{ rotate: 0, opacity: 1 }}
							exit={{ rotate: 90, opacity: 0 }}
							initial={{ rotate: -90, opacity: 0 }}
							key="close"
							transition={{ duration: 0.15 }}
						>
							<X className="h-5 w-5" />
						</motion.span>
					) : (
						<motion.span
							animate={{ rotate: 0, opacity: 1 }}
							exit={{ rotate: -90, opacity: 0 }}
							initial={{ rotate: 90, opacity: 0 }}
							key="open"
							transition={{ duration: 0.15 }}
						>
							<MessageCircle className="h-5 w-5" />
						</motion.span>
					)}
				</AnimatePresence>
			</Button>
		</MotionConfig>
	);
}
