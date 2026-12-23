/** A picture's width for `sizes`: `px` while the site's grid is 1320px wide,
 * then growing with it. Repeats `--site-width`, which `sizes` cannot read. */
export const gridSize = (px: number) => {
	const share = px / 1272;
	return `clamp(${px}px, ${(40 * share).toFixed(2)}vw + ${Math.round(504 * share)}px, ${Math.round(1672 * share)}px)`;
};
