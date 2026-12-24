import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import JsonLd from "@/components/json-ld";
import { ActionArrow } from "@/components/marketing/action";
import { BlogSearch } from "@/components/marketing/blog-search";
import {
	ConstructedGrid,
	GridContainer,
} from "@/components/marketing/section-wrapper";
import { Button } from "@/components/ui/button";
import { H1 } from "@/components/ui/typography";
import { getBlogPosts, searchBlogPosts } from "@/data/blog";
import { BLOG_TOPICS } from "@/data/blog-topics";
import { Link } from "@/i18n/navigation";
import { type LocaleParams, pinLocale } from "@/i18n/static-locale";
import { generateAlternates, localizedUrl, shareImage } from "@/lib/seo";

const POSTS_PER_PAGE = 9;

const TOPICS = BLOG_TOPICS;

const chip =
	"inline-flex h-9 items-center rounded-sm px-3 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/70";

type PageItem = number | "ellipsis";

function computePageItems(page: number, totalPages: number): PageItem[] {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}
	const siblings = 1;
	const leftDots = page - siblings > 3;
	const rightDots = page + siblings < totalPages - 2;
	const windowSize = 3 + 2 * siblings;

	if (!leftDots && rightDots) {
		const items: PageItem[] = Array.from(
			{ length: windowSize },
			(_, i) => i + 1
		);
		items.push("ellipsis", totalPages);
		return items;
	}
	if (leftDots && !rightDots) {
		const items: PageItem[] = [1, "ellipsis"];
		for (let i = totalPages - windowSize + 1; i <= totalPages; i++) {
			items.push(i);
		}
		return items;
	}
	const items: PageItem[] = [1, "ellipsis"];
	for (let i = page - siblings; i <= page + siblings; i++) {
		items.push(i);
	}
	items.push("ellipsis", totalPages);
	return items;
}

interface BlogProps {
	params: LocaleParams;
	searchParams: Promise<{ page?: string; q?: string; topic?: string }>;
}

function pageNumber(value: string | undefined, total: number) {
	const number = Number(value);
	return Number.isInteger(number) ? Math.min(Math.max(1, number), total) : 1;
}

function archivePath(page: number, filtered: boolean) {
	return page > 1 && !filtered ? `/blog?page=${page}` : "/blog";
}

export async function generateMetadata({
	params,
	searchParams,
}: BlogProps): Promise<Metadata> {
	await pinLocale(params);
	const [t, locale] = await Promise.all([getTranslations("blog"), getLocale()]);
	const query = await searchParams;
	const total = Math.ceil(getBlogPosts(locale).length / POSTS_PER_PAGE);
	const path = archivePath(
		pageNumber(query.page, total),
		Boolean(query.q || query.topic)
	);
	const title = t("title");
	const description = t("subtitle");

	return {
		title,
		description,
		alternates: generateAlternates(path, locale),
		openGraph: {
			title: `${title} | webvise`,
			description,
			siteName: "webvise",
			url: localizedUrl(path, locale),
			images: [shareImage(title)],
		},
		twitter: {
			card: "summary_large_image",
			title: `${title} | webvise`,
			description,
		},
	};
}

export default async function BlogPage({ params, searchParams }: BlogProps) {
	await pinLocale(params);
	const [t, locale, query] = await Promise.all([
		getTranslations("blog"),
		getLocale(),
		searchParams,
	]);
	const topic = TOPICS.find((entry) => entry.key === query.topic);
	const search = query.q?.trim().slice(0, 80) ?? "";
	const posts = searchBlogPosts(
		getBlogPosts(locale).filter(
			(post) =>
				!topic ||
				post.tags?.some((tag) =>
					(topic.tags as readonly string[]).includes(tag)
				)
		),
		search
	);
	// Filters ride along in every pagination link.
	const filters = {
		...(topic ? { topic: topic.key } : {}),
		...(search ? { q: search } : {}),
	};
	const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
	const page = pageNumber(query.page, totalPages);
	const blogUrl = localizedUrl("/blog", locale);
	const pageUrl = localizedUrl(
		archivePath(page, Boolean(query.q || query.topic)),
		locale
	);

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"@id": `${pageUrl}#webpage`,
		name: t("title"),
		description: t("subtitle"),
		url: pageUrl,
		isPartOf: { "@id": "https://www.webvise.io/#website" },
		mainEntity: {
			"@type": "Blog",
			"@id": `${blogUrl}#blog`,
			name: t("title"),
			url: blogUrl,
		},
	};

	const paginatedPosts = posts.slice(
		(page - 1) * POSTS_PER_PAGE,
		page * POSTS_PER_PAGE
	);

	const pageItems = computePageItems(page, totalPages);

	return (
		<>
			<JsonLd data={jsonLd} />
			<section className="relative pt-12 pb-20 md:pt-20 md:pb-28">
				<ConstructedGrid variant="page" />
				<GridContainer>
					<div className="grid gap-x-5 gap-y-6 lg:grid-cols-12 lg:items-end">
						<H1 className="lg:col-span-6">{t("title")}</H1>
						<p className="max-w-[52ch] text-foreground text-lg leading-[1.6] lg:col-span-4 lg:col-start-9">
							{t("subtitle")}
						</p>
					</div>

					<div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 md:mt-14">
						<ul className="flex flex-wrap gap-2">
							{[undefined, ...TOPICS].map((entry) => (
								<li key={entry?.key ?? "all"}>
									<Link
										aria-current={
											entry?.key === topic?.key ? "true" : undefined
										}
										className={`${chip} ${
											entry?.key === topic?.key
												? "border border-foreground bg-foreground text-background"
												: "border border-foreground/15 text-foreground hover:bg-foreground/[0.06]"
										}`}
										href={{
											pathname: "/blog",
											query: {
												...(entry ? { topic: entry.key } : {}),
												...(search ? { q: search } : {}),
											},
										}}
									>
										{t(`filter.topics.${entry?.key ?? "all"}`)}
									</Link>
								</li>
							))}
						</ul>
						<BlogSearch
							label={t("filter.search")}
							search={search}
							topic={topic?.key}
						/>
					</div>

					{posts.length === 0 && (
						<p className="mt-10 text-base text-foreground/75 leading-[1.6]">
							{t("filter.empty")}{" "}
							<Link
								className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
								href="/blog"
							>
								{t("filter.reset")}
							</Link>
						</p>
					)}

					<ul className="mt-6 md:mt-8">
						{paginatedPosts.map((post) => (
							<li key={post.slug}>
								<Link
									className="group/arrow -mx-4 grid gap-x-5 gap-y-1.5 rounded-[10px] px-4 py-6 outline-none transition-colors duration-150 hover:bg-card focus-visible:bg-card md:grid-cols-12 md:items-baseline"
									href={`/blog/${post.slug}` as "/blog"}
								>
									<time
										className="text-muted-foreground text-sm tabular-nums md:col-span-2"
										dateTime={post.date}
									>
										{new Date(post.date).toLocaleDateString(locale, {
											day: "numeric",
											month: "short",
											year: "numeric",
										})}
									</time>
									<span className="md:col-span-8">
										<h2 className="text-pretty font-display text-foreground text-lg leading-snug">
											{post.title}
										</h2>
										<span className="mt-1.5 line-clamp-2 block max-w-[68ch] text-base text-foreground/75 leading-[1.6]">
											{post.excerpt}
										</span>
									</span>
									<span className="flex items-center gap-3 text-muted-foreground text-sm tabular-nums md:col-span-2 md:justify-end">
										{post.readingTime} {t("minRead")}
										<span className="text-foreground">
											<ActionArrow />
										</span>
									</span>
								</Link>
							</li>
						))}
					</ul>

					{totalPages > 1 && (
						<nav
							aria-label={t("pagination.label")}
							className="mt-12 grid grid-cols-2 items-center gap-3 sm:flex sm:justify-between md:mt-16"
						>
							{page > 1 ? (
								<Button
									className="max-sm:h-11 max-sm:text-sm"
									render={
										<Link
											href={{
												pathname: "/blog",
												query:
													page === 2
														? filters
														: { ...filters, page: String(page - 1) },
											}}
										/>
									}
									size="sm"
									variant="outline"
								>
									<ChevronLeft data-icon="inline-start" />
									<span>{t("pagination.previous")}</span>
								</Button>
							) : (
								<Button
									aria-hidden="true"
									className="max-sm:h-11 max-sm:text-sm"
									disabled
									size="sm"
									tabIndex={-1}
									variant="outline"
								>
									<ChevronLeft data-icon="inline-start" />
									<span>{t("pagination.previous")}</span>
								</Button>
							)}

							<ol className="col-span-2 row-start-1 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
								{pageItems.map((item, idx) =>
									item === "ellipsis" ? (
										<li
											aria-hidden="true"
											className="px-1 text-muted-foreground text-xs"
											// biome-ignore lint/suspicious/noArrayIndexKey: ellipsis position is stable
											key={`ellipsis-${idx}`}
										>
											…
										</li>
									) : (
										<li key={item}>
											<Button
												aria-current={item === page ? "page" : undefined}
												className="max-sm:size-9"
												render={
													<Link
														href={{
															pathname: "/blog",
															query:
																item === 1
																	? filters
																	: { ...filters, page: String(item) },
														}}
													/>
												}
												size="icon-sm"
												variant={item === page ? "brand" : "outline"}
											>
												{item}
											</Button>
										</li>
									)
								)}
							</ol>

							{page < totalPages ? (
								<Button
									className="max-sm:h-11 max-sm:text-sm"
									render={
										<Link
											href={{
												pathname: "/blog",
												query: { ...filters, page: String(page + 1) },
											}}
										/>
									}
									size="sm"
									variant="outline"
								>
									<span>{t("pagination.next")}</span>
									<ChevronRight data-icon="inline-end" />
								</Button>
							) : (
								<Button
									aria-hidden="true"
									className="max-sm:h-11 max-sm:text-sm"
									disabled
									size="sm"
									tabIndex={-1}
									variant="outline"
								>
									<span>{t("pagination.next")}</span>
									<ChevronRight data-icon="inline-end" />
								</Button>
							)}
						</nav>
					)}
				</GridContainer>
			</section>
		</>
	);
}
