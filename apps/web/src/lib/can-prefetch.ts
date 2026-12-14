/** Save the connection for an actual click on constrained networks. */
export function canPrefetch() {
	const { connection } = navigator as Navigator & {
		connection?: { effectiveType?: string; saveData?: boolean };
	};
	return !(connection?.saveData || connection?.effectiveType?.endsWith("2g"));
}
