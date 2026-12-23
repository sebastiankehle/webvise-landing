import {
	Check,
	CheckCheck,
	FileText,
	GitPullRequest,
	MessageCircle,
	Search,
	ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { gridSize } from "@/lib/grid-size";

// Scaled to the frame, including the small screens next to the project link.
const frame = "grid size-full place-items-center [container-type:inline-size]";
const panel =
	"w-[81%] rounded-[2.4cqw] bg-white p-[4cqw] text-[4cqw] text-[#172234] leading-[1.4] shadow-[0_1.5cqw_5cqw_-1.5cqw_#182b4f40]";
const icon = "size-[4.8cqw] shrink-0";

export function servicePicture(slug: string, t: (key: string) => string) {
	switch (slug) {
		case "booking-event-platforms":
			return (
				<Image
					alt={t("visual.booking")}
					className="object-cover"
					fill
					preload
					sizes={`(min-width: 1322px) ${gridSize(620)}, (min-width: 1024px) 50vw, 100vw`}
					src="/images/campaign/booking.webp"
				/>
			);
		case "agentic-workflow-automation":
			return (
				<div className={`${frame} bg-[#2347ca]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2cqw] font-medium">
							<ShieldCheck aria-hidden className={icon} />
							{t("visual.permissions")}
						</div>
						<div className="mt-[3cqw] flex items-center justify-between border-[#e6e9f0] border-t py-[2.4cqw] text-[3.55cqw]">
							{t("visual.readInvoice")}
							<span className="text-[#106544]">{t("visual.allowed")}</span>
						</div>
						<div className="flex items-center justify-between border-[#e6e9f0] border-t pt-[2.4cqw] text-[3.55cqw]">
							{t("visual.createInvoice")}
							<span className="rounded-full bg-[#ffefd7] px-[2cqw] py-[1cqw] text-[#803d00]">
								{t("visual.approve")}
							</span>
						</div>
					</div>
				</div>
			);
		case "coaching":
			return (
				<div className={`${frame} bg-[#17213a]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2cqw] font-medium">
							<GitPullRequest aria-hidden className={icon} />
							{t("visual.review")}
						</div>
						<div className="my-[3cqw] border-[#e6e9f0] border-y py-[3cqw]">
							{t("visual.doubleClick")}
						</div>
						<div className="flex items-center gap-[1.8cqw] text-[#106544]">
							<CheckCheck aria-hidden className={icon} />
							{t("visual.test")}
						</div>
					</div>
				</div>
			);
		case "seo-geo":
			return (
				<div className={`${frame} bg-[#e6eefb]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2.2cqw] rounded-full bg-[#f0f3f8] px-[3cqw] py-[2cqw]">
							<Search aria-hidden className={icon} />
							Bauunternehmen Wildau
						</div>
						<div className="mt-[4cqw] flex items-center gap-[3cqw]">
							<span className="grid size-[11cqw] shrink-0 place-items-center rounded-full bg-[#163968] font-medium text-white">
								1
							</span>
							<div>
								<div className="font-medium">Märkische Projekt Bau</div>
								<div className="mt-[0.8cqw] text-[#526078] text-[3.4cqw]">
									{t("visual.rank")}
								</div>
							</div>
						</div>
					</div>
				</div>
			);
		case "ai-chatbots":
			return (
				<div className={`${frame} bg-[#dfe8ef]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2cqw] font-medium">
							<MessageCircle aria-hidden className={icon} />
							{t("visual.assistant")}
						</div>
						<div className="my-[3cqw] ml-auto w-fit rounded-[2cqw] rounded-br-none bg-[#193146] px-[2.4cqw] py-[1.5cqw] text-white">
							{t("visual.question")}
						</div>
						{t("visual.answer")}
					</div>
				</div>
			);
		case "company-brain-memory-systems":
			return (
				<div className={`${frame} bg-[#dee8ff]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2cqw] text-[#425174]">
							<Search aria-hidden className={icon} />
							{t("visual.query")}
						</div>
						<div className="my-[3cqw] font-display text-[5.8cqw]">
							{t("visual.decision")}
						</div>
						<div className="border-[#748fcf] border-l-2 pl-[2.5cqw]">
							{t("visual.source")}
							<div className="text-[#546489] text-[3.5cqw]">
								Jules · Slack · #launch
							</div>
						</div>
					</div>
				</div>
			);
		case "ai-consulting":
			return <ImportComparison t={t} />;
		case "ai-automation":
			return (
				<div className={`${frame} bg-[#163635]`}>
					<div className={panel}>
						<div className="flex items-center gap-[2cqw] font-medium">
							<FileText aria-hidden className={icon} />
							{t("visual.file")}
						</div>
						<div className="my-[3cqw] flex justify-between rounded-[1.4cqw] bg-[#ffefd7] p-[2cqw] text-[3.7cqw]">
							<span>01002 · {t("visual.description")}</span>
							<span>180 m²</span>
						</div>
						<div className="flex items-center gap-[2cqw] text-[#0c6947]">
							<Check aria-hidden className={icon} />
							{t("visual.found")}
						</div>
					</div>
				</div>
			);
		default:
			return null;
	}
}

export function ImportComparison({ t }: { t: (key: string) => string }) {
	return (
		<span className="grid size-full place-items-center bg-[#142e30] text-white [container-type:inline-size]">
			<span className="grid w-[84%] gap-[3.4cqw] text-[3.65cqw] leading-snug">
				<span className="font-medium text-[4.4cqw]">{t("visual.time")}</span>
				<span className="flex justify-between">
					{t("visual.manual")}
					<span>{t("visual.hours")}</span>
				</span>
				<span className="-mt-[1.7cqw] h-[2cqw] rounded-full bg-[#acd8cd]" />
				<span className="flex justify-between">
					{t("visual.withAi")}
					<span>{t("visual.minutes")}</span>
				</span>
				<span className="-mt-[1.7cqw] h-[2cqw] w-[1.67%] rounded-full bg-[#ffac60]" />
				<span className="border-white/20 border-t pt-[2.4cqw] text-[3.3cqw] text-white/85">
					{t("visual.reviewNote")}
				</span>
			</span>
		</span>
	);
}
