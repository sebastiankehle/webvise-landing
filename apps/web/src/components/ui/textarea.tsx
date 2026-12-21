import type * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn(
				"min-h-24 w-full min-w-0 rounded-sm border border-foreground/55 bg-card px-2.5 py-2 text-base outline-none transition-colors placeholder:text-foreground/75 focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 dark:bg-card/35 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:disabled:bg-muted/60",
				className
			)}
			data-slot="textarea"
			{...props}
		/>
	);
}

export { Textarea };
