"use client";

import {
	ArrowLeft,
	ArrowRight,
	Building,
	Building2,
	Check,
	House,
	Search,
	Trees,
	Warehouse,
	X,
} from "lucide-react";
import type { ComponentType } from "react";
import {
	type Act,
	Collapse,
	Roll,
	Stage,
	Text,
	Window,
} from "@/components/stageshow/kit";
import "./project-fz.css";

// project card: the financing application of finanzierungszertifikat.com,
// the buyer's side, in its own look. Beats: the pointer answers two questions
// in turn, each answer moving the progress and the step count on; on the
// third it types the postcode. Plays once.
//
// Real strings: the wordmark, the progress label, the three questions in the
// order the application asks someone who is still searching, their answers,
// the postcode's label and hint, Zurück and Weiter, and the application's own
// percentages. The application has ten steps; the scene shows the first three.

interface Choice {
	icon: ComponentType<{ size?: number; strokeWidth?: number }>;
	label: string;
}

interface S {
	done: number;
	postcode: string;
	step: number;
}

const STEPS: { choices: Choice[]; pick: number; question: string }[] = [
	{
		question: "Welche Immobilie möchten Sie finanzieren?",
		pick: 5,
		choices: [
			{ label: "Haus", icon: House },
			{ label: "Reihenhaus", icon: Warehouse },
			{ label: "Eigentumswohnung", icon: Building },
			{ label: "Grundstück", icon: Trees },
			{ label: "Mehrfamilienhaus", icon: Building2 },
			{ label: "Noch auf Suche", icon: Search },
		],
	},
	{
		question: "Möchten Sie wissen, welcher Kaufpreis zu Ihnen passt?",
		pick: 0,
		choices: [
			{ label: "Ja", icon: Check },
			{ label: "Nein", icon: X },
		],
	},
];
const POSTCODE = "10115";
const PROGRESS = [0, 9, 18];
const TOTAL = 10;

const initial: S = { done: 0, postcode: "", step: 1 };
const poster: S = { done: 2, postcode: POSTCODE, step: 3 };

async function script(a: Act<S>) {
	await a.wait(1000);
	for (let i = 0; i < STEPS.length; i++) {
		a.mark(`step-${i + 1}`);
		await a.move({ at: `pick-${i}`, x: 0.7, y: 0.6 });
		await a.wait(180);
		await a.click({ at: `pick-${i}`, x: 0.7, y: 0.6 });
		a.put({ done: i + 1 });
		await a.wait(650);
		a.put({ step: i + 2 });
		await a.wait(550);
	}
	a.mark("postcode");
	await a.move({ at: "postcode", x: 0.3, y: 0.5 });
	await a.wait(150);
	await a.click({ at: "postcode", x: 0.3, y: 0.5 });
	await a.type("postcode", POSTCODE, { interval: 120 });
	await a.wait(300);
	await a.move("rest", { duration: 700 });
	await a.wait(2400);
}

export default function FzScene() {
	return (
		<Stage<S>
			className="wpf"
			cursor={{ at: { x: 330, y: 214 } }}
			fill
			height={250}
			initial={initial}
			play="once"
			poster={poster}
			script={script}
			width={400}
		>
			{(s) => (
				<>
					<Window className="wpf-win" url="finanzierungszertifikat.com">
						<div className="wpf-page">
							<div className="wpf-progress">
								<div className="wpf-progress-head">
									<Text className="wpf-faint">Fortschritt Ihrer Anfrage</Text>
									<span className="wpf-pct">
										<Roll delay={150}>{`${PROGRESS[s.done]} %`}</Roll>
									</span>
								</div>
								<div className="wpf-track">
									<span
										className="wpf-fill"
										style={{ width: `${PROGRESS[s.done]}%` }}
									/>
								</div>
							</div>

							{STEPS.map((step, n) => (
								<Collapse
									from={n === 0 ? undefined : "below"}
									key={step.question}
									open={s.step === n + 1}
									reveal={n === 0 ? undefined : "drop"}
								>
									<div className="wpf-step">
										<Text className="wpf-q">{step.question}</Text>
										<div className="wpf-tiles">
											{step.choices.map((choice, i) => {
												const picked = i === step.pick;
												return (
													<span
														className="wpf-tile"
														data-cursor={picked ? "pointer" : undefined}
														data-on={(picked && s.done > n) || undefined}
														data-target={picked ? `pick-${n}` : undefined}
														key={choice.label}
													>
														<choice.icon size={15} strokeWidth={1.5} />
														<Text>{choice.label}</Text>
													</span>
												);
											})}
										</div>
									</div>
								</Collapse>
							))}

							<Collapse from="below" open={s.step === 3} reveal="drop">
								<div className="wpf-step">
									<Text className="wpf-q">
										Wo sollte sich Ihr Wunschobjekt befinden?
									</Text>
									<Text className="wpf-label">Postleitzahl</Text>
									<span
										className="wpf-field"
										data-cursor="ibeam"
										data-on={s.postcode.length > 0 || undefined}
										data-target="postcode"
									>
										<span className="wpf-value">{s.postcode}</span>
										<span className="wpf-caret" />
									</span>
									<Text className="wpf-faint wpf-hint">
										5-stellige PLZ des gewünschten Standorts
									</Text>
									<div className="wpf-nav">
										<span className="wpf-back">
											<ArrowLeft size={11} strokeWidth={2} />
											Zurück
										</span>
										<span
											className="wpf-go"
											data-on={s.postcode.length === 5 || undefined}
										>
											Weiter
											<ArrowRight size={11} strokeWidth={2} />
										</span>
									</div>
								</div>
							</Collapse>
							<span className="wpf-rest" data-target="rest" />
						</div>
					</Window>

					<div className="wpf-count">
						<Text className="wpf-faint">Schritt</Text>
						<span className="wpf-count-n">
							<Roll delay={250}>{`${s.step}`}</Roll>
							<span className="wpf-count-of">/ {TOTAL}</span>
						</span>
					</div>
				</>
			)}
		</Stage>
	);
}
