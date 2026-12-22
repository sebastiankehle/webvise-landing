import "@webvise-app/env/web";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import {
	SCREENCURVE_PATTERNS,
	SCREENCURVE_VERSION,
} from "./src/data/asset-version";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
	typedRoutes: true,
	reactCompiler: true,
	transpilePackages: ["shiki"],
	experimental: {
		// Works around a Next 16.4 bug (WEB-589). Route prediction, on by
		// default and undocumented, never fills the `rest` param of a slot's
		// [...rest] page beside a dynamic children route (`reifyRouteTree` in
		// optimistic-routes.js: "This should never happen"). The server's @cta
		// segment then differs from the guess, and the client re-requests it
		// without pause while the link is in view. /de URLs are rewritten, so
		// never predicted. The flag may not last: Next's code for the off path
		// "will be removed once optimisticRouting is stable". Upstream:
		// vercel/next.js#100055, fixed by #101477 (16.5.0-canary.46, not in
		// 16.4.6). Remove this flag on the first stable release with #101477,
		// once `pnpm --filter web e2e` passes without it.
		optimisticRouting: false,
		// Vercel restores this cache from the release before. On 2026-12-23 it
		// brought back an older index.css, and the live site lost rules that the
		// code had.
		turbopackFileSystemCacheForBuild: false,
	},
	// The confirm route reads blog content at request time to pick the
	// topic-specific welcome email; without this the files are not bundled.
	outputFileTracingIncludes: {
		"/api/newsletter/confirm": ["./content/blog/**/*"],
		// The chat assistant knows every project and article from its file.
		"/api/ai/chat": ["./content/case-studies/**/*", "./content/blog/**/*"],
	},
	images: {
		localPatterns: [
			{ pathname: "/**", search: "" },
			{
				pathname: "/images/case-studies/ohyp-fintech/**",
				search: "?v=20261111-eagle-obsidian",
			},
			{
				pathname: "/images/case-studies/rautenberg-pitch-engine/**",
				search: "?v=20261111-eagle-obsidian",
			},
			{
				pathname: "/images/case-studies/mp-bau-construction/**",
				search: "?v=065b54f",
			},
			...SCREENCURVE_PATTERNS.map((pathname) => ({
				pathname,
				search: `?v=${SCREENCURVE_VERSION}`,
			})),
			{
				pathname: "/images/case-studies/webvise/**",
				search: "?v=20261117-badge",
			},
		],
		// Include the wall's phone and desktop tiles between the default widths.
		imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 384, 480, 512],
		qualities: [75, 80, 85, 90, 95, 100],
	},
	skipTrailingSlashRedirect: true,
	async rewrites() {
		return [
			{
				source: "/ingest/static/:path*",
				destination: "https://eu-assets.i.posthog.com/static/:path*",
			},
			{
				source: "/ingest/array/:path*",
				destination: "https://eu-assets.i.posthog.com/array/:path*",
			},
			{
				source: "/ingest/:path*",
				destination: "https://eu.i.posthog.com/:path*",
			},
		];
	},
	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{
						key: "Permissions-Policy",
						value: "camera=(), microphone=(), geolocation=()",
					},
				],
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/case-studies/ohyp-fintech",
				destination: "/case-studies/finanzierungszertifikat",
				permanent: true,
			},
			{
				source: "/:locale(en|de)/case-studies/ohyp-fintech",
				destination: "/:locale/case-studies/finanzierungszertifikat",
				permanent: true,
			},
			{
				source: "/case-studies/mp-bau-construction",
				destination: "/case-studies/maerkische-projekt-bau",
				permanent: true,
			},
			{
				source: "/:locale(en|de)/case-studies/mp-bau-construction",
				destination: "/:locale/case-studies/maerkische-projekt-bau",
				permanent: true,
			},
			{
				source: "/apple-touch-icon.png",
				destination: "/apple-icon",
				permanent: false,
			},
			{
				source: "/apple-touch-icon-precomposed.png",
				destination: "/apple-icon",
				permanent: false,
			},
			// Short address for the Panorama Vienna website draft.
			{
				source: "/panorama-vienna",
				destination: "https://panoramavienna-entwurf.vercel.app",
				permanent: false,
			},
			// English legal pages kept their own path names and now sit under /en.
			{
				source: "/imprint",
				destination: "/en/imprint",
				permanent: true,
			},
			{
				source: "/privacy",
				destination: "/en/privacy",
				permanent: true,
			},
			{
				source: "/systems/ai-assisted-workflow-automation",
				destination: "/services/agentic-workflow-automation",
				permanent: true,
			},
			{
				source: "/:locale(en|de)/systems/ai-assisted-workflow-automation",
				destination: "/:locale/services/agentic-workflow-automation",
				permanent: true,
			},
			{
				source: "/services/ai-assisted-workflow-automation",
				destination: "/services/agentic-workflow-automation",
				permanent: true,
			},
			{
				source: "/:locale(en|de)/services/ai-assisted-workflow-automation",
				destination: "/:locale/services/agentic-workflow-automation",
				permanent: true,
			},
			{
				source: "/systems/:slug",
				destination: "/services/:slug",
				permanent: true,
			},
			{
				source: "/:locale(en|de)/systems/:slug",
				destination: "/:locale/services/:slug",
				permanent: true,
			},
		];
	},
};

export default withNextIntl(nextConfig);
