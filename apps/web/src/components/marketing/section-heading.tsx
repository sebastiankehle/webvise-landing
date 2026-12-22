import type { ReactNode } from "react";

import { H2, Lead } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/** A section title, with an optional description and route beside it. */
export function SectionHeading({
	action,
	className,
	description,
	title,
}: {
	action?: ReactNode;
	className?: string;
	description?: string;
	title: ReactNode;
}) {
	if (description) {
		return (
			<div className={cn("grid gap-5 lg:grid-cols-3 lg:items-end", className)}>
				<H2 className="max-w-[660px] lg:col-span-2">{title}</H2>
				<div className="max-w-[560px]">
					<Lead>{description}</Lead>
					{action && <div className="mt-5">{action}</div>}
				</div>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"flex flex-wrap items-end justify-between gap-x-10 gap-y-4",
				className
			)}
		>
			<H2>{title}</H2>
			{action && <div className="pb-1">{action}</div>}
		</div>
	);
}
