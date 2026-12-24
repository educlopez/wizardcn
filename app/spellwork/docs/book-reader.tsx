"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { catalog } from "./catalog";
import { play } from "../sound/sound";
import { Preview } from "./preview";
import { EffectPreview } from "../effects/studio";
import { createBook, capture } from "./paper";
import { writeDiary } from "./diary";
import "@fontsource/italianno/latin-400.css";
import "@fontsource/caveat/latin-500.css";
import s from "./spellbook.module.css";

function Spread({ index }: { index: number }) {
	const { slug, title, group, description } = catalog[index];
	return (
		<div className={s.spread}>
			<div className={s.entry}>
				<div className={s.caption}>{group}</div>
				<div className={s.copy}>
					<h1>{title}</h1>
					<p data-entry="">{description}</p>
				</div>
				<small>{index * 2 + 1}</small>
			</div>
			<div className={s.study}>
				<div data-preview="" className={s.plate}>
					{slug === "veil" ||
					slug === "beam" ||
					slug === "voice" ||
					slug === "familiar" ? (
						<EffectPreview slug={slug} initial="owl" />
					) : (
						<Preview slug={slug} compact />
					)}
				</div>
				<small>{index * 2 + 2}</small>
			</div>
		</div>
	);
}
type Book = ReturnType<typeof createBook>;
type Turn = {
	dir: number;
	p: number;
	rise: number;
	ready: boolean;
	goal?: number;
	frame: number;
};
/** Receives a setter from 0 (shut) to 1 (open) and returns its cleanup. */
type Opening = (set: (progress: number) => void) => () => void;
export default function BookReader({ initial, opening }: { initial: number; opening?: Opening }) {
	const [index, setIndex] = useState(initial);
	const [target, setTarget] = useState<number | null>(null);
	const [fallback, setFallback] = useState(false);
	const root = useRef<HTMLDivElement>(null),
		canvas = useRef<HTMLCanvasElement>(null),
		live = useRef<HTMLDivElement>(null),
		queued = useRef<HTMLDivElement>(null);
	const turn = useRef<Turn | null>(null),
		engine = useRef<Book | null>(null);
	const grip = useRef<{ id: number; x: number; y: number; dir: number } | null>(
		null,
	);
	const quiet = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
	const opened = useRef(false);
	const cover = useRef(opening ? 0 : 1);
	const [shut, setShut] = useState(Boolean(opening));
	const stopInk = useRef<(() => void) | undefined>(undefined);
	function reset() {
		if (turn.current) cancelAnimationFrame(turn.current.frame);
		turn.current = null;
		grip.current = null;
		if (live.current) live.current.style.visibility = "";
		engine.current?.idle();
	}
	useLayoutEffect(() => {
		const node = root.current!;
		function setup() {
			reset();
			setTarget(null);
			engine.current?.dispose();
			engine.current = null;
			try {
				engine.current = createBook(
					canvas.current!,
					node.clientWidth,
					node.clientHeight,
					matchMedia("(max-width: 800px)").matches,
					index / (catalog.length - 1),
				);
				setFallback(false);
				if (cover.current < 1) engine.current.open(cover.current);
			} catch {
				setFallback(true);
			}
		}
		setup();
		let w = node.clientWidth,
			h = node.clientHeight;
		const observer = new ResizeObserver(() => {
			if (w !== node.clientWidth || h !== node.clientHeight) {
				w = node.clientWidth;
				h = node.clientHeight;
				setup();
			}
		});
		observer.observe(node);
		return () => {
			stopInk.current?.();
			reset();
			observer.disconnect();
			engine.current?.dispose();
			engine.current = null;
		};
	}, [index, initial]);
	// The first page writes itself once the book is open to be read.
	useEffect(() => {
		if (shut || opened.current || quiet()) return;
		let alive = true;
		const page = live.current;
		if (page) page.style.visibility = "hidden";
		document.fonts.ready.then(() => {
			if (page) page.style.visibility = "";
			if (!alive || !live.current || turn.current) return;
			opened.current = true;
			stopInk.current = writeDiary(live.current, 0);
		});
		return () => { alive = false; };
	}, [shut]);
	// Once open it stays open: nothing swaps under the reader's hands.
	useEffect(() => {
		if (!opening) return;
		const node = root.current!;
		let release: (() => void) | undefined;
		const finish = () => {
			release?.();
			release = undefined;
			cover.current = 1;
			engine.current?.idle();
			setShut(false);
		};
		if (quiet() || !engine.current || matchMedia("(max-width: 800px)").matches) {
			finish();
			return;
		}
		node.addEventListener("focusin", finish, { once: true });
		let done = false;
		release = opening((progress) => {
			if (done) return;
			cover.current = progress;
			if (progress < 1) engine.current?.open(progress);
			else {
				done = true;
				play("page");
				queueMicrotask(finish);
			}
		});
		return () => {
			release?.();
			node.removeEventListener("focusin", finish);
		};
	}, [opening]);
	function begin(dir: number) {
		if (shut || turn.current || !catalog[index + dir]) return;
		stopInk.current?.();
		play("page");
		turn.current = { dir, p: 0, rise: 0, ready: false, frame: 0 };
		setTarget(index + dir);
	}
	function draw(t: Turn) {
		if (!t.ready) return;
		engine.current?.draw(t.p, t.rise);
		live.current!.style.visibility = "hidden";
	}
	function settle(goal: number) {
		const t = turn.current;
		if (!t) return;
		t.goal = goal;
		if (!t.ready) return;
		cancelAnimationFrame(t.frame);
		let start: number | undefined;
		const from = t.p,
			lift = t.rise;
		const duration = goal ? Math.max(260, 890 * (1 - from)) : 300;
		function tick(now: number) {
			if (!t || t !== turn.current) return;
			// Start at the exact dragged pose (or the flat page), even if
			// preparing the two textures delayed the first paint.
			start ??= now;
			const time = Math.min(1, Math.max(0, (now - start) / duration));
			const ease = time * time * (3 - 2 * time);
			t.p = from + (goal - from) * ease;
			t.rise =
				lift * (1 - ease) +
				root.current!.clientHeight *
					0.21 *
					Math.sin(Math.PI * t.p) *
					Math.sin(Math.PI * time);
			if (time < 1) {
				draw(t);
				t.frame = requestAnimationFrame(tick);
			} else {
				if (goal) setIndex(index + t.dir);
				else reset();
				setTarget(null);
			}
		}
		t.frame = requestAnimationFrame(tick);
	}
	useEffect(() => {
		const t = turn.current;
		if (target === null || !t) return;
		let active = true;
		const finish = () => {
			if (!active) return;
			const next = t.goal === 1;
			reset();
			if (next) setIndex(target);
			setTarget(null);
		};
		if (quiet() || !engine.current) {
			finish();
			return;
		}
		Promise.all([
			capture(live.current!.firstElementChild as HTMLElement),
			capture(queued.current!.firstElementChild as HTMLElement),
		])
			.then(([a, b]) => {
				if (!active || t !== turn.current) return;
				engine.current!.prepare(t.dir, a, b);
				t.ready = true;
				if (t.goal !== undefined) settle(t.goal);
				else draw(t);
			})
			.catch(finish);
		return () => {
			active = false;
		};
	}, [target]);
	function go(dir: number) {
		if (turn.current) return;
		if (quiet() || !engine.current) {
			if (!catalog[index + dir]) return;
			play("page");
			setIndex(index + dir);
			return;
		}
		begin(dir);
		settle(1);
	}
	const end = (id: number, x: number, cancel: boolean) => {
		const g = grip.current;
		if (!g || id !== g.id) return;
		grip.current = null;
		const travel = g.dir * (g.x - x);
		if (!turn.current) {
			if (!cancel && (Math.abs(travel) < 8 || travel > 55)) go(g.dir);
			return;
		}
		settle(
			!cancel && travel > Math.min(90, root.current!.clientWidth * 0.16)
				? 1
				: 0,
		);
	};
	return (
		<div
			className={s.book}
			ref={root}
			data-fallback={fallback || undefined}
			data-shut={shut || undefined}
			tabIndex={0}
			aria-label="Book pages"
			onPointerDown={(e) => {
				if (
					turn.current ||
					!e.isPrimary ||
					e.button !== 0 ||
					(e.target as Element).closest("[data-preview],button,a")
				)
					return;
				const r = e.currentTarget.getBoundingClientRect();
				const dir = e.clientX > r.left + r.width / 2 ? 1 : -1;
				if (!catalog[index + dir]) return;
				grip.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dir };
				e.currentTarget.setPointerCapture(e.pointerId);
			}}
			onPointerLeave={() => {
				if (!turn.current && !shut) engine.current?.hover(0);
			}}
			onPointerMove={(e) => {
				if (
					!shut &&
					!grip.current &&
					!turn.current &&
					e.pointerType === "mouse" &&
					!quiet()
				) {
					const r = e.currentTarget.getBoundingClientRect();
					const x = e.clientX - r.left,
						y = r.bottom - e.clientY,
						dir = x > r.width / 2 ? 1 : -1;
					engine.current?.hover(
						y >= 0 &&
							y < 105 &&
							Math.min(x, r.width - x) < 105 &&
							catalog[index + dir]
							? dir
							: 0,
					);
				}
				const g = grip.current;
				if (!g || g.id !== e.pointerId) return;
				const dx = (g.x - e.clientX) * g.dir,
					dy = Math.max(0, g.y - e.clientY);
				if (!turn.current && Math.max(dx, dy) < 6) return;
				if (quiet() || !engine.current) return;
				begin(g.dir);
				const t = turn.current;
				if (!t) return;
				t.p = Math.min(
					0.99,
					Math.max(dx, dy * 0.24) / e.currentTarget.clientWidth,
				);
				t.rise = dy;
				draw(t);
			}}
			onPointerUp={(e) => end(e.pointerId, e.clientX, false)}
			onLostPointerCapture={(e) => end(e.pointerId, e.clientX, true)}
			onPointerCancel={(e) => end(e.pointerId, e.clientX, true)}
		>
			<canvas ref={canvas} className={s.scene} aria-hidden="true" />
			<div ref={live} className={s.live} key={index}>
				<Spread index={index} />
			</div>
			{target !== null && (
				<div ref={queued} className={s.queue} aria-hidden="true" inert>
					<Spread index={target} />
				</div>
			)}
			<nav aria-label="Turn pages" className={s.pages}>
				<button
					type="button"
					data-turn="prev" aria-label="Previous page"
					disabled={!index}
					onClick={() => go(-1)}
				>
					← {catalog[index - 1]?.title}
				</button>
				<span aria-live="polite">
					{index + 1} / {catalog.length}
				</span>
				<button
					type="button"
					data-turn="next" aria-label="Next page"
					disabled={index === catalog.length - 1}
					onClick={() => go(1)}
				>
					{catalog[index + 1]?.title} →
				</button>
			</nav>
		</div>
	);
}
