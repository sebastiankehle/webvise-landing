import { useId } from "react";
import type { Language } from "./campaign";
import styles from "./operate-art.module.css";

export function OperateArt({ locale }: { locale: Language }) {
	const room = { de: "Wohnen", en: "Living room", width: 6, depth: 4 };
	const id = useId();
	const scale = Math.min(26, 192 / (room.width + room.depth));
	const w = room.width * scale;
	const d = room.depth * scale;
	const height = 2.65 * scale;
	const openings = { left: [0.5], right: [0.25, 0.71] };
	return (
		<div aria-hidden className={`light ${styles.art}`}>
			<svg
				aria-hidden="true"
				className={styles.drawing}
				fill="none"
				viewBox="0 0 420 300"
			>
				<defs>
					<pattern
						height="5"
						id={`${id}-cut`}
						patternUnits="userSpaceOnUse"
						width="5"
					>
						<rect fill="var(--accent)" height="5" width="5" />
						<path d="M0 5L5 0" opacity=".45" stroke="currentColor" />
					</pattern>
					<pattern
						height="8"
						id={`${id}-boards`}
						patternUnits="userSpaceOnUse"
						width="40"
					>
						<rect fill="var(--brand-surface)" height="8" width="40" />
						<path
							d="M0 0H40M0 4H40M12 0V4M32 4V8"
							stroke="var(--brand-border)"
							strokeWidth=".65"
						/>
					</pattern>
					<g id={`${id}-window`} stroke="currentColor">
						<path
							d="M0 0h32v29H0zM2 2h28v25H2zM15 2v25M17 2v25M-2 29h36v2H-2z"
							fill="var(--card)"
						/>
						<path
							d="M2 2l13 12-13 13M30 2L17 14l13 13"
							opacity=".48"
							strokeDasharray="2 2"
						/>
					</g>
				</defs>
				{/* Vertical section on the adjoining part of the drawing sheet. */}
				<g fill="none" opacity=".5" stroke="currentColor" strokeWidth=".85">
					<path d="M0 29H390V281H0M0 239H390M139 239V281M284 239V281" />
					<path
						d="M0 61H85V92H70V75H0ZM0 184H70V164H85V212H0Z"
						fill={`url(#${id}-cut)`}
					/>
					<path d="M0 80H65V95H91V57H0M0 179H65V161H91V184H110M74 95V161M77 95V161M81 95V161M71 101H84M71 155H84M0 193H70M0 217H91V202" />
					<path d="M98 57H121M98 184H121M115 50V191M111 61l8-8M111 188l8-8M18 45V226" />
					<path d="M0 126H141M78 29V239" strokeDasharray="10 3 2 3" />
				</g>
				<g
					stroke="currentColor"
					strokeLinejoin="round"
					transform={`translate(${266 - (w - d) / 2} ${195 - (w + d) / 2})`}
				>
					{/* Both wall elevations and the floor use the same 2:1 projection. */}
					{[-1, 1].map((side) => {
						const span = side === 1 ? w : d;
						const windows = side === 1 ? openings.right : openings.left;
						return (
							<g key={side} transform={`matrix(${side} .5 0 1 0 0)`}>
								<path
									d={`M0 0V-${height}H${span}V0Z`}
									fill={side === 1 ? "var(--background)" : "var(--accent)"}
								/>
								<path
									d={`M0 -${height}v-5H${span + 5}V-5l-5 5V-${height}Z`}
									fill={`url(#${id}-cut)`}
								/>
								<path
									d={`M0 -4H${span}M${span} -${height}l5 -5`}
									opacity=".55"
								/>
								{windows.map((center) => (
									<use
										href={`#${id}-window`}
										key={center}
										transform={`translate(${center * span} ${-height * 0.84}) scale(${scale / 19.2}) translate(-16 0)`}
									/>
								))}
							</g>
						);
					})}
					<rect
						fill={`url(#${id}-boards)`}
						height={d}
						stroke="var(--brand)"
						transform="matrix(1 .5 -1 .5 0 0)"
						width={w}
					/>
					{[1, -1].map((side) => {
						const length = side === 1 ? w : d;
						const offset = side === 1 ? d : w;
						return (
							<g
								key={side}
								transform={`translate(${-side * offset} ${offset / 2})`}
							>
								<g transform={`matrix(${side} .5 0 1 0 0)`}>
									<path d={`M0 0H${length}V8H0Z`} fill={`url(#${id}-cut)`} />
									<path d={`M0 3H${length}`} />
									<path
										d={`M-24 28H${length - 4}M-4 14l-20 20M${length - 4} 14l-20 20M-14 23v10M${length - 14} 23v10`}
										fill="none"
									/>
								</g>
								<text
									textAnchor="middle"
									transform={`translate(${side * (length / 2 - 14)} ${length / 4 + 21}) rotate(${side * 26.565})`}
									y="5"
								>
									{(side === 1 ? room.width : room.depth).toLocaleString(
										locale
									)}{" "}
									m
								</text>
							</g>
						);
					})}
				</g>
				<text x="155" y="265">
					{locale === "de" ? "Grundriss EG.pdf" : "Floor plan.pdf"}
				</text>
				<text textAnchor="middle" x="337" y="265">
					{room[locale]}
				</text>
			</svg>
		</div>
	);
}
