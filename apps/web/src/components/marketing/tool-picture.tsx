import { CheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { freeTools } from "@/data/free-tools";

const panel =
	"rounded-[12px] bg-white text-[#0e1217] shadow-[0_16px_36px_-20px_rgba(14,18,23,0.45)]";

/** The three assistants the check asks, each with an answer to compare. */
function Answers() {
	return (
		<div className="grid size-full content-center gap-2.5 bg-[#dfe6ee] px-6">
			{["ChatGPT", "Gemini", "Perplexity"].map((name, index) => (
				<div className={`${panel} px-4 py-3`} key={name}>
					<span className="font-medium text-sm">{name}</span>
					<span className="mt-2 flex gap-1.5">
						<span
							className="h-1.5 rounded-full bg-[#0e1217]/15"
							style={{ width: `${46 - index * 9}%` }}
						/>
						<span className="h-1.5 w-1/5 rounded-full bg-[#ff8918]" />
						<span
							className="h-1.5 rounded-full bg-[#0e1217]/15"
							style={{ width: `${14 + index * 9}%` }}
						/>
					</span>
				</div>
			))}
		</div>
	);
}

/** The rules the generator writes. */
function Rules() {
	return (
		<div className="grid size-full content-center bg-[#0d1b26] px-6 font-[Menlo,Consolas,monospace] text-[#dbe6ee] text-[0.8125rem] leading-[2]">
			{[
				["User-agent", "GPTBot"],
				["Allow", "/"],
				["Disallow", "/intern/"],
				["Sitemap", "/sitemap.xml"],
			].map(([rule, value]) => (
				<span key={rule}>
					<span className="text-[#8fb3c9]">{rule}:</span> {value}
				</span>
			))}
		</div>
	);
}

/** One page loading on a phone and on a desktop. */
function Loading() {
	const t = useTranslations("wpHealthReport.results");
	return (
		<div className="grid size-full content-center gap-3 bg-[#cddccb] px-6">
			{[
				{ label: t("mobile"), width: "42%" },
				{ label: t("desktop"), width: "84%" },
			].map(({ label, width }) => (
				<div className={`${panel} px-4 py-4`} key={label}>
					<span className="font-medium text-sm">{label}</span>
					<span className="mt-2.5 block h-2 rounded-full bg-[#0e1217]/10">
						<span
							className="block h-full rounded-full bg-[#1f6b45]"
							style={{ width }}
						/>
					</span>
				</div>
			))}
		</div>
	);
}

/** The planner's first question. */
function Question() {
	const t = useTranslations("projectScope");
	return (
		<div className="grid size-full content-center bg-[#ebe7fb] px-6">
			<div className={`${panel} p-4`}>
				<span className="block h-1 rounded-full bg-[#0e1217]/10">
					<span className="block h-full w-1/10 rounded-full bg-[#664dc1]" />
				</span>
				<span className="mt-3 block font-medium text-sm">
					{t("questions.project.title")}
				</span>
				{(["website", "internalTool"] as const).map((option, index) => (
					<span
						className="mt-2 flex items-center gap-2 rounded-[8px] px-2.5 py-2 text-[0.8125rem] leading-tight ring-1 ring-[#0e1217]/10 data-[chosen=true]:bg-[#664dc1] data-[chosen=true]:text-white"
						data-chosen={index === 0}
						key={option}
					>
						{index === 0 ? (
							<CheckIcon className="size-3.5 shrink-0" strokeWidth={2.4} />
						) : (
							<span className="size-3.5 shrink-0 rounded-full ring-1 ring-[#0e1217]/25 ring-inset" />
						)}
						{t(`questions.project.options.${option}.label`)}
					</span>
				))}
			</div>
		</div>
	);
}

const pictures = {
	aiVisibilityCheck: Answers,
	projectScope: Question,
	robotsLlmsGenerator: Rules,
	wpHealthReport: Loading,
} satisfies Record<(typeof freeTools)[number]["key"], () => React.ReactNode>;

/** What a free tool works on, drawn small beside its words. */
export default function ToolPicture({
	tool,
}: {
	tool: (typeof freeTools)[number]["key"];
}) {
	const Picture = pictures[tool];
	return (
		<div aria-hidden="true" className="h-full">
			<Picture />
		</div>
	);
}
