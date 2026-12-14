// web.ts validates these optional strings when Next loads its config.
// Only the public values belong in the browser bundle.
export const env = {
	NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN:
		process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || undefined,
	NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST || undefined,
	NEXT_PUBLIC_VERCEL_ENV: process.env.NEXT_PUBLIC_VERCEL_ENV || undefined,
};
