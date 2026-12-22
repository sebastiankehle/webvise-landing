import * as THREE from "three";
import { OutlineEffect } from "three/examples/jsm/effects/OutlineEffect.js";

import { buildDamper } from "./damper-geometry";

/**
 * Kernspan's damper, live. On its own site the visitor's scroll drives one
 * `journey` from 0 to 1: side view, axial deconstruction, inspection roll,
 * the side arms sliding off, reassembly. Here the same journey runs on a
 * clock, loops, and can be scrubbed by hand. Motion curves and colours are
 * the project's own; only the driver and the framing are new: the camera
 * keeps the whole stack inside the picture, however far apart it stands.
 */

type Stops = [number, number][];

const FOV = 30;
const TAU = Math.PI * 2;
const SPIN_SPEED = 0.24;
// The site couples three extra turns to the scroll. On a clock that reads as
// a part that only spins, so the loop keeps one.
const SCROLL_SPIN = 1;
const PUMP_SPEED = 0.58;
const PUMP_STROKE = 0.045;
const SIDE_X = 0.85;
const SIDE_Y = -3.53;
const SIDE_Z = -1.25;
const ROOT_SCALE = 1.1;
/** Width of an edge line and of the silhouette, in CSS pixels. */
const EDGE = 0.9;
const CONTOUR = 1.1;
/** CSS pixels one unit of the part fills before its edges start to thin: at
 * full width they would run together on a small part. */
const FINE = 90;
/** The most pixels the canvas may hold. */
const MOST = 9_500_000;
/** How fast the part closes in on the scroll, per second. A mouse wheel moves
 * the page in steps; at this rate the part glides from one to the next and
 * still rests about a quarter of a second after the page does. */
const FOLLOW = 26;
/** Seconds for one journey, and the rest it takes assembled at each end. */
const LOOP = 24;
const REST = 1.4;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => {
	const c = clamp01(t);
	return c * c * (3 - 2 * c);
};
const settle = (t: number) => {
	const c = clamp01(t);
	return 1 - (1 - c) * (1 - c);
};
const smoothRange = (a: number, b: number, v: number) =>
	smooth((v - a) / (b - a));
const linearRange = (a: number, b: number, v: number) =>
	clamp01((v - a) / (b - a));
const settleRange = (a: number, b: number, v: number) =>
	settle((v - a) / (b - a));

function valueAt(p: number, stops: Stops, range: typeof smoothRange) {
	if (p <= stops[0][0]) {
		return stops[0][1];
	}
	for (let i = 1; i < stops.length; i++) {
		const [pa, va] = stops[i - 1];
		const [pb, vb] = stops[i];
		if (p <= pb) {
			return lerp(va, vb, range(pa, pb, p));
		}
	}
	return stops.at(-1)?.[1] ?? 0;
}

const ROT_X: Stops = [
	[0, SIDE_X],
	[0.12, SIDE_X - 0.08],
	[0.28, SIDE_X + 0.12],
	[0.42, SIDE_X + 0.01],
	[0.58, SIDE_X + 0.14],
	[0.74, SIDE_X - 0.04],
	[0.88, SIDE_X + 0.08],
	[1, SIDE_X],
];
const ROT_Y: Stops = [
	[0, SIDE_Y],
	[0.14, SIDE_Y - 0.58],
	[0.3, SIDE_Y - 0.85],
	[0.46, SIDE_Y - 1.55],
	[0.62, SIDE_Y - TAU + 0.54],
	[0.76, SIDE_Y - TAU - 0.08],
	[0.9, SIDE_Y - TAU - 0.52],
	[1, -TAU + SIDE_Y],
];
const ROT_Z: Stops = [
	[0, SIDE_Z],
	[0.14, SIDE_Z + 0.14],
	[0.3, SIDE_Z - 0.08],
	[0.48, SIDE_Z + 0.1],
	[0.64, SIDE_Z - 0.04],
	[0.8, SIDE_Z + 0.09],
	[0.92, SIDE_Z - 0.05],
	[1, SIDE_Z],
];
// These two tracks end where they start, so the loop has no seam.
const ROOT_Y: Stops = [
	[0, 0.01],
	[0.1, 0],
	[0.16, -0.02],
	[0.24, 0.01],
	[0.34, -0.01],
	[0.45, -0.01],
	[0.58, -0.01],
	[0.7, 0.01],
	[0.84, -0.01],
	[0.92, 0.01],
	[1, 0.01],
];
const ROOT_X: Stops = [
	[0, 0],
	[0.1, -0.05],
	[0.16, -0.07],
	[0.24, 0.04],
	[0.34, 0.01],
	[0.48, -0.03],
	[0.58, 0.05],
	[0.7, -0.01],
	[0.84, 0.03],
	[0.92, -0.03],
	[1, 0],
];
const AXIAL_ROLL: Stops = [
	[0, 0],
	[0.12, -0.31],
	[0.28, -0.67],
	[0.46, -0.86],
	[0.62, -0.22],
	[0.76, 1.2],
	[0.9, 1.45],
	[1, 1.82],
];
const EXPLODE: Stops = [
	[0, 0],
	[0.08, 0],
	[0.16, 0.34],
	[0.3, 0.76],
	[0.4, 0.98],
	[0.5, 0.78],
	[0.6, 0.46],
	[0.68, 0.12],
	[0.72, 0],
	[1, 0],
];

// The body holds its roll while the side arms are off, or they would read as
// mounted at the wrong angle.
const SPIN_HOLD_START = 0.72;
const SPIN_HOLD_END = 0.92;
function spinProgress(x: number) {
	if (x <= SPIN_HOLD_START) {
		return x;
	}
	return x >= SPIN_HOLD_END
		? x - (SPIN_HOLD_END - SPIN_HOLD_START)
		: SPIN_HOLD_START;
}
const rollAt = (j: number) => {
	const held = spinProgress(j);
	return valueAt(held, AXIAL_ROLL, smoothRange) + held * TAU * SCROLL_SPIN;
};
const ROLL_PER_LOOP = rollAt(1) - rollAt(0);

/** Dark stage at both ends, light paper through the deconstruction. */
const PHASE: Stops = [
	[0, 1],
	[0.14, 1],
	[0.225, 0],
	[0.89, 0],
	[0.975, 1],
	[1, 1],
];

/** Canvas pixels per CSS pixel. A plain display has one pixel for a line and
 * four samples to smooth it with, which leaves stairs, so there the picture is
 * drawn at twice the size and averaged down. */
const densityFor = (width: number, height: number) => {
	const own = devicePixelRatio;
	return Math.min(
		own < 2 ? own * 2 : Math.min(own, 3),
		Math.max(own, Math.sqrt(MOST / (width * height)))
	);
};

/** How far and where the part stands at one point of the journey. */
interface Script {
	/** How far the side arms have slid off, 0 to 1. */
	arms: (j: number) => number;
	EXPLODE: Stops;
	/** The ground: 1 is the dark stage, 0 the light paper. */
	PHASE: Stops;
	/** How strongly the sprung parts pump, 0 to 1. */
	pump: (j: number) => number;
	ROOT_X: Stops;
	ROOT_Y: Stops;
	ROT_X: Stops;
	ROT_Y: Stops;
	ROT_Z: Stops;
	roll: (j: number) => number;
	/** How long the innermost module waits for the outermost one, as a share of
	 * the time the stack takes to come apart. */
	stagger: number;
}

/** The project's own journey, for the clock and the slider. */
const TOUR: Script = {
	EXPLODE,
	PHASE,
	ROOT_X,
	ROOT_Y,
	ROT_X,
	ROT_Y,
	ROT_Z,
	arms: (j) => settleRange(0.72, 0.84, j) * (1 - settleRange(0.9, 0.98, j)),
	pump: (j) => smoothRange(0.1, 0.24, j) * (1 - smoothRange(0.66, 0.76, j)),
	roll: rollAt,
	stagger: 0,
};

/** One even stretch of a track that starts and ends gently. */
const eased = (
	[a, from]: [number, number],
	[b, to]: [number, number],
	curve = smooth
): Stops =>
	Array.from({ length: 33 }, (_, i) => [
		lerp(a, b, i / 32),
		lerp(from, to, curve(i / 32)),
	]);

/** The journey under a scrolling page that holds the stage: lit on the dark
 * ground, the part comes apart from both ends inward while the ground turns to
 * paper, stands labelled, and goes back together. It turns the same way
 * throughout, and already before the page is held. */
const PASS: Script = {
	EXPLODE: [
		[0.03, 0],
		[0.48, 1],
		[0.66, 1],
		[0.98, 0],
	],
	// Light adds up linearly and the eye does not: this curve looks even.
	PHASE: eased([0.14, 1], [0.4, 0], (t) => smooth(t) ** 2.2),
	ROOT_X: [[0, 0]],
	ROOT_Y: [[0, 0]],
	ROT_X: eased([0, SIDE_X], [1, SIDE_X + 0.1]),
	ROT_Y: eased([0, SIDE_Y], [1, SIDE_Y - 0.9]),
	ROT_Z: eased([0, SIDE_Z], [1, SIDE_Z + 0.12]),
	arms: () => 0,
	pump: () => 0,
	roll: (j) => j * 4,
	stagger: 0.4,
};

// The project's own tones.
const PAPER = 0xe2_e7_eb;
const STAGE = 0x1f_26_2d;
const PAPER_LINE = 0x4e_5a_64;
const PAPER_OUTLINE = 0x45_51_5c;
const STAGE_FILL = 0x36_3b_3f;
const STAGE_LINE = 0x1b_20_25;
const STAGE_OUTLINE = 0x12_17_1a;
const STAGE_SHADOW = 0x29_2d_30;
const STAGE_HIGHLIGHT = 0xca_e1_f6;

function armSide(name: string) {
	if (name === "Lagerbock rechts") {
		return 1;
	}
	return name === "Lagerbock links" ? -1 : 0;
}

interface OutlineParameters {
	alpha?: number;
	color?: number[];
	thickness?: number;
	visible?: boolean;
}

/** What one drawn frame shows, for text laid over the picture. */
export interface DamperFrame {
	/** 1 on the dark stage, 0 on paper. */
	dark: number;
	explode: number;
	/** The ground as painted, `#rrggbb`. */
	ground: string;
	journey: number;
	/** Where each named module stands, in CSS pixels from the top left, and how
	 * much of its own way it has gone, 0 to 1. */
	parts: { gone: number; name: string; x: number; y: number }[];
	/** The part's turn about its own axis, in radians. */
	roll: number;
	rotation: [x: number, y: number, z: number];
}

export interface DamperStage {
	dispose: () => void;
	/** Hand the journey back to the clock, from where the hand left it. */
	release: () => void;
	/** Take the journey by hand, 0 to 1. */
	scrub: (scroll: number) => void;
	setRunning: (running: boolean) => void;
}

/** Lets the page paint and take input before the next piece of work. */
const pause = () =>
	new Promise<void>((resolve) => {
		setTimeout(resolve);
	});

/** Builds the part in short steps, so a page that is scrolling keeps moving. */
export async function mountDamper(
	canvas: HTMLCanvasElement,
	host: HTMLElement,
	options: {
		/** How much of the picture's smaller side the stack may span when it
		 * stands fully apart, 0 to 1. Assembled, the part comes a step closer. */
		fill?: number;
		/** Pixels at the foot of the picture the part keeps clear, for a control
		 * laid over it. */
		inset?: number;
		/** Follow a scrolling page: apart and together once, and still while the
		 * page is. */
		pass?: boolean;
		onFrame?: (frame: DamperFrame) => void;
		onJourney?: (journey: number) => void;
		onReady?: () => void;
	} = {}
): Promise<DamperStage | null> {
	const fill = options.fill ?? 0.86;
	const inset = options.inset ?? 0;
	const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
	const { pass } = options;
	const script = pass ? PASS : TOUR;
	// The clock eases between its stops; the tracks for the scroll carry their
	// own curves.
	const track = (p: number, stops: Stops) =>
		valueAt(p, stops, pass ? linearRange : smoothRange);
	const { EXPLODE, ROOT_X, ROOT_Y, ROT_X, ROT_Y, ROT_Z, roll } = script;
	// Under reduced motion the part holds one pose, on the ground it loads on
	const phase = (j: number) => (pass && reduced ? 1 : track(j, script.PHASE));

	// Keep the still when software rendering would block scrolling.
	const context = canvas.getContext("webgl2", {
		alpha: false,
		antialias: true,
		failIfMajorPerformanceCaveat: true,
		powerPreference: "high-performance",
	});
	if (!context) {
		return null;
	}
	const renderer = new THREE.WebGLRenderer({ canvas, context });

	const scene = new THREE.Scene();
	const ground = new THREE.Color(STAGE);
	scene.background = ground;
	// Under the scroll the part has to read the same at every size, and in a
	// small frame the camera stands far enough back for fog to swallow it.
	scene.fog = pass ? null : new THREE.Fog(STAGE, 52, 150);
	const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
	const damper = buildDamper();
	await damper.traces.reduce(
		(before, trace) => before.then(pause).then(trace),
		Promise.resolve()
	);
	await pause();

	// Measure each module in place. The frame loop reads from that where the
	// stack ends, so the part turns about its middle and the camera backs off
	// as the stack grows.
	const inner = new THREE.Group();
	inner.add(damper.root);
	const part = new THREE.Group();
	part.add(inner);
	scene.add(part);
	damper.setExplode(0);
	const box = new THREE.Box3().setFromObject(damper.root);
	const size = box.getSize(new THREE.Vector3());
	const centre = box.getCenter(new THREE.Vector3());
	const reachOf = (length: number) => Math.hypot(size.x, length, size.z) / 2;
	const whole = reachOf(size.y);
	const farthest = Math.max(
		...damper.modules.map((mod) => Math.abs(mod.exploded.y))
	);
	const pieces = damper.modules.map((mod) => {
		const own = new THREE.Box3().setFromObject(mod.group);
		return {
			foot: own.min.y,
			gone: 0,
			head: own.max.y,
			// The parts are modelled in place, so a group's origin is not where the
			// part is.
			middle: own.getCenter(new THREE.Vector3()),
			mod,
			// The module with the longest way leaves first and comes home last, so
			// no two ever pass through each other.
			wait: script.stagger * (1 - Math.abs(mod.exploded.y) / farthest),
		};
	});
	const goneAt = (explode: number, wait: number) =>
		script.stagger
			? smoothRange(wait, wait + 1 - script.stagger, explode)
			: explode;

	const paper = new THREE.Color(PAPER);
	const stage = new THREE.Color(STAGE);
	const paperFill = new THREE.Color(PAPER).multiplyScalar(0.9);
	const stageFill = new THREE.Color(STAGE_FILL);
	const paperLine = new THREE.Color(PAPER_LINE);
	const stageLine = new THREE.Color(STAGE_LINE);
	const paperOutline = new THREE.Color(PAPER_OUTLINE);
	const stageOutline = new THREE.Color(STAGE_OUTLINE);
	const surface = new THREE.Color();
	const line = new THREE.Color();
	const outline = new THREE.Color();
	damper.surfaceMat.uniforms.uShadowColor.value.setHex(STAGE_SHADOW);
	damper.surfaceMat.uniforms.uHighlightColor.value.setHex(STAGE_HIGHLIGHT);

	const outlineParameters = damper.outlineMat.userData
		.outlineParameters as OutlineParameters;
	outlineParameters.alpha = 0.88;
	outlineParameters.visible = true;
	const outlineEffect = new OutlineEffect(renderer, {
		defaultAlpha: 0.88,
		defaultKeepAlive: true,
	});

	const paint = (dark: number) => {
		ground.copy(paper).lerp(stage, dark);
		scene.fog?.color.copy(ground);
		surface.copy(paperFill).lerp(stageFill, dark);
		line.copy(paperLine).lerp(stageLine, dark);
		outline.copy(paperOutline).lerp(stageOutline, dark);
		damper.surfaceMat.uniforms.uColor.value.copy(surface);
		damper.surfaceMat.uniforms.uShade.value = Math.round(dark * 1000) / 1000;
		damper.surfaceMat.uniforms.uInkColor.value.copy(outline);
		damper.edgeMat.color.copy(line);
		outlineParameters.color = [outline.r, outline.g, outline.b];
	};

	const tanFov = Math.tan((FOV * Math.PI) / 180 / 2);
	let aspect = 1;
	/** The share of the picture's height the inset takes. */
	let clear = 0;

	let clock = 0;
	let journey = 0;
	let held: number | null = null;
	/** How fast the journey moves toward the hand, per second. */
	let speed = 0;
	let spin = 0;
	let elapsed = 0;
	const position = new THREE.Vector3();

	const draw = (dt: number) => {
		elapsed += dt;
		if (held === null) {
			const before = Math.floor(clock / LOOP);
			clock += dt;
			// A new lap starts at roll zero again; carry the lap's roll into the
			// free spin so the part does not jump.
			spin += (Math.floor(clock / LOOP) - before) * ROLL_PER_LOOP;
			journey = clamp01(((clock % LOOP) - REST) / (LOOP - 2 * REST));
		} else {
			// A critically damped spring: it starts and stops softly, never swings.
			const gap = journey - held;
			const pull = (speed + FOLLOW * gap) * dt;
			const fade = Math.exp(-FOLLOW * dt);
			speed = (speed - FOLLOW * pull) * fade;
			journey = held + (gap + pull) * fade;
			if (Math.abs(journey - held) < 0.0004 && Math.abs(speed) < 0.02) {
				journey = held;
				speed = 0;
			}
		}
		// A scrubbed value shows even under reduced motion; the free loop does not.
		const scroll = reduced && held === null ? 0 : journey;
		const j = clamp01(scroll);

		const explode = track(j, EXPLODE);
		const split = script.arms(j);
		const stroke =
			script.pump(j) *
			(Math.sin(elapsed * PUMP_SPEED * TAU) * PUMP_STROKE +
				smoothRange(0.1, 0.24, j) * (1 - smoothRange(0.56, 0.7, j)) * 0.1);
		// Back off until the part's whole reach spans its share of the free
		// area's smaller side: `fill` when apart, a little more when assembled.
		let head = Number.NEGATIVE_INFINITY;
		let foot = Number.POSITIVE_INFINITY;
		for (const piece of pieces) {
			piece.gone = goneAt(explode, piece.wait);
			const shift = piece.mod.exploded.y * piece.gone;
			head = Math.max(head, piece.head + shift);
			foot = Math.min(foot, piece.foot + shift);
		}
		const reach = reachOf(head - foot) * ROOT_SCALE;
		const share = lerp(Math.min(1, fill + 0.14), fill, explode);
		const distance = reach / (share * tanFov * Math.min(1 - clear, aspect));

		const dark = phase(j);
		paint(dark);
		const unit = lastHeight / (2 * tanFov * distance);
		damper.edgeMat.linewidth = EDGE * density * Math.min(1, unit / FINE);
		part.rotation.x = track(j, ROT_X);
		part.rotation.y = track(j, ROT_Y);
		part.rotation.z = track(j, ROT_Z);
		part.scale.setScalar(ROOT_SCALE);
		part.position.set(
			track(j, ROOT_X) * whole,
			track(j, ROOT_Y) * whole + clear * tanFov * distance,
			0
		);
		damper.root.position.set(-centre.x, -(head + foot) / 2, -centre.z);

		// Before and after the page is held, the part keeps turning at the pace
		// it has in between.
		spin = pass
			? roll(scroll - j)
			: spin +
				dt * SPIN_SPEED * lerp(1, 0.28, Math.max(explode, split)) * (1 - split);
		inner.rotation.y = roll(j) + spin;

		for (const { gone, mod } of pieces) {
			position.lerpVectors(mod.home, mod.exploded, gone);
			// The cast side arms leave along the body's own lateral axis.
			position.x += (armSide(mod.name) * 2.05 * split) / ROOT_SCALE;
			if (mod.sprung) {
				position.y += stroke;
			}
			mod.group.position.copy(position);
		}

		camera.position.set(0, 0, distance);
		camera.lookAt(0, 0, 0);
		outlineEffect.render(scene, camera);
		options.onJourney?.(j);
		options.onFrame?.({
			dark,
			explode,
			ground: `#${ground.getHexString()}`,
			journey: j,
			parts: pieces.map(({ gone, middle, mod }) => {
				mod.group.localToWorld(position.copy(middle)).project(camera);
				return {
					gone,
					name: mod.name,
					x: ((position.x + 1) / 2) * lastWidth,
					y: ((1 - position.y) / 2) * lastHeight,
				};
			}),
			roll: inner.rotation.y,
			rotation: [part.rotation.x, part.rotation.y, part.rotation.z],
		});
	};

	let frame = 0;
	let last = 0;
	let running = false;
	const tick = (now: number) => {
		draw(last ? Math.min(0.05, (now - last) / 1000) : 1 / 60);
		last = now;
		frame =
			running || (held !== null && journey !== held)
				? requestAnimationFrame(tick)
				: 0;
	};
	const wake = () => {
		if (!frame) {
			last = 0;
			frame = requestAnimationFrame(tick);
		}
	};

	let lastWidth = 0;
	let lastHeight = 0;
	let density = 0;
	const resize = () => {
		const width = host.clientWidth;
		const height = host.clientHeight;
		if (!(width && height)) {
			return;
		}
		const next = densityFor(width, height);
		// ResizeObserver reports the initial box again after the first draw.
		if (width === lastWidth && height === lastHeight && next === density) {
			return;
		}
		lastWidth = width;
		lastHeight = height;
		density = next;
		renderer.setPixelRatio(density);
		renderer.setSize(width, height, false);
		damper.edgeMat.resolution.set(width * density, height * density);
		damper.surfaceMat.uniforms.uDensity.value = density;
		outlineParameters.thickness = (2 * CONTOUR) / height;
		aspect = width / height;
		clear = inset / height;
		camera.aspect = aspect;
		camera.updateProjectionMatrix();
		if (!running) {
			draw(0);
		}
	};
	const observer = new ResizeObserver(resize);
	observer.observe(host);
	// A window moved to another display keeps its size and changes its density.
	window.addEventListener("resize", resize);
	resize();
	options.onReady?.();

	return {
		dispose: () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", resize);
			damper.dispose();
			renderer.forceContextLoss();
			renderer.dispose();
		},
		release: () => {
			if (held === null) {
				return;
			}
			held = null;
			clock =
				Math.floor(clock / LOOP) * LOOP + REST + journey * (LOOP - 2 * REST);
			if (!running) {
				draw(0);
			}
		},
		scrub: (scroll) => {
			held = scroll;
			if (pass && !reduced) {
				wake();
			} else if (!running) {
				// No loop to ease toward it: jump there and draw one frame.
				journey = held;
				speed = 0;
				draw(0);
			}
		},
		setRunning: (next) => {
			if (next === running || reduced) {
				return;
			}
			running = next;
			cancelAnimationFrame(frame);
			frame = 0;
			if (running) {
				wake();
			}
		},
	};
}
