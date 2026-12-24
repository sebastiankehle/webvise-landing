"use client";

import {
	type Act,
	Check,
	Stage,
	Text,
	Window,
} from "@/components/stageshow/kit";
import "./case-hyyve-steps.css";

// project card: how a change reaches everyone in hyyve, in the product's dark
// look. Beats: the three steps run and tick one after another; when hyyve has
// saved the change, the date of the other three people turns to the new one.
// No pointer: this is what the system does. Plays once.
//
// Real strings (the site's own section): the title, the three steps, the four
// people and both dates.

interface S {
	run: number;
}

const PEOPLE = ["Sven", "Petra", "Olga", "Emil"];
const TASKS = [
	{
		title: "Someone says it",
		line: "“The scaffold has to go by 23 January.”",
	},
	{
		title: "hyyve checks and saves it",
		line: "Links, access rights, who and when",
	},
	{
		title: "Everyone has the new state",
		line: "On every connected computer",
	},
];

const initial: S = { run: -1 };
const poster: S = { run: 3 };

async function script(a: Act<S>) {
	await a.wait(1000);
	a.mark("run");
	for (let i = 0; i < TASKS.length; i++) {
		a.put({ run: i });
		await a.wait(1500);
	}
	a.mark("done");
	a.put({ run: TASKS.length });
	await a.wait(2600);
}

export default function HyyveStepsScene() {
	return (
		<Stage<S>
			className="wph"
			fill
			height={250}
			initial={initial}
			play="once"
			poster={poster}
			script={script}
			theme="dark"
			width={400}
		>
			{(s) => (
				<Window className="wph-win" title="hyyve">
					<div className="wph-page">
						<div className="wph-people">
							{PEOPLE.map((name, i) => {
								// Sven says it, so he has the new date first
								const fresh = s.run >= (i === 0 ? 1 : 3);
								return (
									<div
										className="wph-person"
										data-fresh={fresh || undefined}
										key={name}
									>
										<Text className="wph-name">{name}</Text>
										<span className="wph-date">
											{fresh ? "23 January" : "30 January"}
										</span>
									</div>
								);
							})}
						</div>

						<div className="wph-tasks">
							{TASKS.map((task, i) => (
								<div
									className="wph-task"
									data-done={s.run > i || undefined}
									data-run={s.run === i || undefined}
									key={task.title}
								>
									<Check on={s.run > i} pending={s.run === i} size={13} />
									<div className="wph-task-text">
										<Text className="wph-task-title">{task.title}</Text>
										<Text className="wph-task-line">{task.line}</Text>
									</div>
									<span className="wph-bar" />
								</div>
							))}
						</div>
					</div>
				</Window>
			)}
		</Stage>
	);
}
