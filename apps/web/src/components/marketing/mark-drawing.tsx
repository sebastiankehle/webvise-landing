import {
	Draw,
	GEOMETRY,
	markConstruction,
	Pop,
} from "@/app/[locale]/(marketing)/brand/brand-figures";
import { MARK_PARTS } from "@/components/logo";
import { cn } from "@/lib/utils";

const WIDTH = 900;
const HEIGHT = 900;
const SCALE = 17;
const LEFT = 200;
const TOP = 322;

/** The mark and the drawing it comes from, as the brand page constructs it:
 * the lines draw themselves in when the block scrolls into view, then the
 * mark fills. Decoration on the closing section, in the ground's own ink. */
export default function MarkDrawing({ className }: { className?: string }) {
	const c = markConstruction(LEFT, TOP, SCALE);
	const [, apexY] = GEOMETRY.apex;
	const levels = [0, 3.667, 7.667, 15].map((v) => TOP + SCALE * v);
	const quiet = "color-mix(in oklab, var(--foreground) 24%, transparent)";
	const ink = "color-mix(in oklab, var(--foreground) 60%, transparent)";
	return (
		<svg
			aria-hidden="true"
			className={cn("mark-drawing", className)}
			fill="none"
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			xmlns="http://www.w3.org/2000/svg"
		>
			{levels.map((y, i) => (
				<Draw
					d={`M0 ${y}H${WIDTH}`}
					key={y}
					ms={i * 50}
					stroke={quiet}
					width={1}
				/>
			))}
			{c.edges.map((d, i) => (
				<Draw d={d} key={d} ms={150 + i * 60} stroke={quiet} width={1} />
			))}
			{c.circles.map((d, i) => (
				<Draw d={d} key={d} ms={450 + i * 90} stroke={ink} width={1.25} />
			))}
			<Pop ms={1100}>
				<g transform={`translate(${LEFT} ${TOP}) scale(${SCALE})`}>
					{MARK_PARTS.map((d) => (
						<path className="fill-logo" d={d} key={d} />
					))}
				</g>
			</Pop>
			<Pop ms={900}>
				{[
					...c.tangents,
					[LEFT + SCALE * GEOMETRY.apex[0], TOP + SCALE * apexY] as const,
				].map(([x, y]) => (
					<circle
						className="fill-brand"
						cx={x}
						cy={y}
						key={`${x}-${y}`}
						r="3.5"
					/>
				))}
			</Pop>
		</svg>
	);
}
