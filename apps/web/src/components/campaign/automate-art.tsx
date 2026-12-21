import "@/components/stageshow/kit/stage.css";
import styles from "./automate-art.module.css";
import type { Language } from "./campaign";

export function PitchSources({ locale }: { locale: Language }) {
	return (
		<div
			aria-hidden="true"
			className={`ss-stage ${styles.art} ${styles.pitch}`}
			data-still=""
		>
			{[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
				<div
					className={styles.sheet}
					key={number}
					style={{ rotate: `${number * 4.5 - 31}deg` }}
				>
					0{number}
					{number === 8 && (
						<div className={styles.title}>
							{locale === "de" ? "Doku-Pitch" : "Film pitch"}
						</div>
					)}
					<div className={styles.lines} />
					<div className={styles.lines} />
					<div className={styles.lines} />
				</div>
			))}
			<div className={styles.note}>
				{locale === "de" ? "Schreibstil" : "Writing style"}
				<span>{locale === "de" ? "8 Pitches" : "8 pitches"}</span>
			</div>
		</div>
	);
}
