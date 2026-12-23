"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import { type Act, BrandMark, Stage } from "@/components/stageshow/kit";
import { Playback } from "@/components/stageshow/kit/playback";
import "./project-vellkeep.css";

const path = "/images/case-studies/vellkeep";

const copy = {
	de: {
		question: "Warum startet Atlas eine Woche später?",
		group: "Die Entscheidung zum Projektstart",
		previous: "Vorherige Karte",
		next: "Nächste Karte",
		cards: [
			[
				"Antwort",
				"Am 14. Mai hat der Support eine Schulung. Am 21. Mai kann er den Start begleiten.",
				"Quelle · Launch decision.md",
			],
			[
				"Projektnotiz",
				"Am 6. Mai bestätigt Jules den neuen Starttermin für den 21. Mai.",
				"Slack · #launch",
			],
			[
				"Original",
				"Jules bestätigt Erins Vorschlag um 9:31 Uhr. „Wir starten am 21. Mai.“",
				"#launch · 6. Mai",
			],
		],
	},
	en: {
		question: "Why did the Atlas launch move by a week?",
		group: "The launch decision",
		previous: "Previous card",
		next: "Next card",
		cards: [
			[
				"Answer",
				"Support has training on May 14. The team can cover the launch on May 21.",
				"Source · Launch decision.md",
			],
			[
				"Project note",
				"The new launch date is May 21. Jules confirmed the change on May 6.",
				"Slack · #launch",
			],
			[
				"Original",
				"Jules replies to Erin at 9:31 am. “Confirmed. We launch May 21.”",
				"#launch · May 6",
			],
		],
	},
} as const;

async function openFolder(act: Act<{ open: boolean }>) {
	await act.wait(150);
	act.put({ open: true });
}

const apps = ["Claude", "Obsidian", "Slack"] as const;

function AppMark({ index }: { index: number }) {
	if (index === 2) {
		return <BrandMark brand="slack" size={26} tile={false} />;
	}
	return (
		<Image
			alt=""
			height={26}
			src={`${path}/${index === 0 ? "claude-ai-icon" : "obsidian"}.svg`}
			unoptimized
			width={26}
		/>
	);
}

/** The folder with its three cards, `active` in front. */
function Deck({ active, locale }: { active: number; locale: "de" | "en" }) {
	const { cards } = copy[locale];
	return (
		<Stage
			fill
			greys="cool"
			height={490}
			initial={{ open: false }}
			play="once"
			poster={{ open: true }}
			script={openFolder}
			width={560}
		>
			{({ open }) => (
				<div className="vk-deck" data-open={open}>
					{apps.map((app, index) => (
						<div
							className="vk-sheet"
							data-position={(index - active + apps.length) % apps.length}
							key={app}
						>
							<div className="vk-label">
								<AppMark index={index} />
								<span>{app}</span>
							</div>
							<div className="vk-note">{cards[index][1]}</div>
							<div className="vk-source">{cards[index][2]}</div>
						</div>
					))}
					<div className="vk-sleeve">
						<Image
							alt=""
							height={42}
							src={`${path}/vellkeep.svg`}
							unoptimized
							width={40}
						/>
						Vellkeep
					</div>
				</div>
			)}
		</Stage>
	);
}

/** The folder in a project card. It turns to the next card by itself: the
 * answer, the note behind it and the message it came from. */
export function VellkeepCard({ locale }: { locale: "de" | "en" }) {
	const { paused } = useContext(Playback);
	const [active, setActive] = useState(0);
	useEffect(() => {
		if (paused) {
			return;
		}
		const timer = setInterval(
			() => setActive((index) => (index + 1) % apps.length),
			3500
		);
		return () => clearInterval(timer);
	}, [paused]);
	return (
		<div className="vk-card">
			<Deck active={active} locale={locale} />
		</div>
	);
}

/** Adapted from the Vellkeep folder. The example uses only the public Atlas notes. */
export default function VellkeepScene({ locale }: { locale: "de" | "en" }) {
	const [active, setActive] = useState(0);
	const t = copy[locale];
	const card = t.cards[active];
	function turn(step: number) {
		setActive((index) => (index + step + apps.length) % apps.length);
	}
	return (
		<fieldset aria-label={t.group} className="vk-scene">
			<div className="vk-intro">
				<div className="vk-title">{t.question}</div>
				<div className="vk-picker">
					{apps.map((app, index) => (
						<button
							aria-pressed={active === index}
							key={app}
							onClick={() => setActive(index)}
							type="button"
						>
							<span>0{index + 1}</span> {t.cards[index][0]}
						</button>
					))}
				</div>
			</div>
			<div className="vk-folder">
				<div aria-hidden="true">
					<Deck active={active} locale={locale} />
				</div>
				<div className="vk-turn">
					<button
						aria-label={t.previous}
						onClick={() => turn(-1)}
						type="button"
					>
						<ArrowLeft aria-hidden size={18} />
					</button>
					<span aria-hidden="true">{active + 1} / 3</span>
					<button aria-label={t.next} onClick={() => turn(1)} type="button">
						<ArrowRight aria-hidden size={18} />
					</button>
				</div>
			</div>
			<span aria-atomic="true" aria-live="polite" className="sr-only">
				{apps[active]}. {card[1]} {card[2]}
			</span>
		</fieldset>
	);
}
