"use client";

import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";

import {
	BannerAsset,
	ProjectBanner,
	type Tagline,
	WallpaperAsset,
} from "@/components/marketing/media-asset";
import { Option, Segmented } from "@/components/marketing/segmented";
import linkedinProjects from "../../../../../public/brand-assets/webvise-linkedin-banner-projects.png";
import linkedinSocial from "../../../../../public/brand-assets/webvise-linkedin-banner-social.png";
import xProjects from "../../../../../public/brand-assets/webvise-x-banner-projects.png";
import xSocial from "../../../../../public/brand-assets/webvise-x-banner-social.png";

const VARIANTS = ["light", "inverted", "brand"] as const;
type Variant = (typeof VARIANTS)[number];
type BannerVariant = Variant | "projects" | "social";

const DOTS: Record<Variant, string> = {
	light: "#f8fafb",
	inverted: "#050a0f",
	brand: "#ff8918",
};

function GroundOptions({
	onChange,
	value,
}: {
	onChange: (variant: Variant) => void;
	value: BannerVariant;
}) {
	const t = useTranslations("media");
	return VARIANTS.map((variant) => (
		<Option
			key={variant}
			onClick={() => onChange(variant)}
			selected={value === variant}
		>
			<span
				aria-hidden="true"
				className="size-2.5 rounded-full border border-foreground/15"
				style={{ backgroundColor: DOTS[variant] }}
			/>
			{t(`grounds.${variant}`)}
		</Option>
	));
}

const BANNERS = {
	linkedin: {
		file: "webvise-linkedin-banner",
		projects: linkedinProjects,
		social: linkedinSocial,
	},
	x: { file: "webvise-x-banner", projects: xProjects, social: xSocial },
} as const;

/** The project wall or the headline on one of the three grounds. */
export function BannerStage({
	filmCredit,
	kind,
	tagline,
}: {
	filmCredit: ReactNode;
	kind: keyof typeof BANNERS;
	tagline: Tagline;
}) {
	const t = useTranslations("media");
	const [variant, setVariant] = useState<BannerVariant>("projects");
	const { file, projects, social } = BANNERS[kind];
	const filename = `${file}-${variant}.png`;

	return (
		<div>
			<div className="max-sm:[&_button]:px-2 max-[375px]:[&_button]:px-1.5 max-[375px]:[&_fieldset]:text-xs max-sm:[&_span]:hidden">
				<Segmented label={t(`sections.${kind}.title`)}>
					<Option
						onClick={() => setVariant("projects")}
						selected={variant === "projects"}
					>
						{t("partner")}
					</Option>
					<Option
						onClick={() => setVariant("social")}
						selected={variant === "social"}
					>
						{t("social")}
					</Option>
					<GroundOptions onChange={setVariant} value={variant} />
				</Segmented>
			</div>
			<div className="brand-stage-in mt-4" key={variant}>
				{variant === "projects" || variant === "social" ? (
					<>
						<ProjectBanner
							alt={t("projectsAlt", {
								corner: t(variant === "social" ? "socialAlt" : "partnerAlt"),
							})}
							filename={filename}
							image={variant === "social" ? social : projects}
						/>
						{filmCredit}
					</>
				) : (
					<BannerAsset
						filename={filename}
						height={projects.height}
						subtitle={t("subtitle")}
						tagline={tagline}
						variant={variant}
						width={projects.width}
					/>
				)}
			</div>
		</div>
	);
}

/** The desktop and the phone wallpaper side by side, on one ground. */
export function WallpaperStage({ tagline }: { tagline: Tagline }) {
	const t = useTranslations("media");
	const [variant, setVariant] = useState<Variant>("light");

	return (
		<div>
			<Segmented label={t("ground")}>
				<GroundOptions onChange={setVariant} value={variant} />
			</Segmented>
			<div
				className="brand-stage-in mt-4 grid items-start gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1fr)_15rem]"
				key={variant}
			>
				<div>
					<p className="mb-3 text-foreground text-sm">
						{t("sections.wallpapers.desktop")}
					</p>
					<WallpaperAsset
						filename={`webvise-wallpaper-desktop-${variant}.png`}
						height={1440}
						tagline={tagline}
						variant={variant}
						width={2560}
					/>
				</div>
				<div className="w-full max-w-60 lg:max-w-none">
					<p className="mb-3 text-foreground text-sm">
						{t("sections.wallpapers.phone")}
					</p>
					<WallpaperAsset
						filename={`webvise-wallpaper-mobile-${variant}.png`}
						height={2532}
						tagline={tagline}
						variant={variant}
						width={1170}
					/>
				</div>
			</div>
		</div>
	);
}
