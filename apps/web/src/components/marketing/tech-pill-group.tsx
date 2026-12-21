import { MarketingTag } from "@/components/marketing/marketing-tag";

export function TechPillGroup({ items }: { items: string[] }) {
	return (
		<div className="flex flex-wrap gap-2">
			{items.map((tech) => (
				<MarketingTag
					className="border-foreground/15 bg-transparent text-foreground"
					key={tech}
					variant="subtle"
				>
					{tech}
				</MarketingTag>
			))}
		</div>
	);
}
