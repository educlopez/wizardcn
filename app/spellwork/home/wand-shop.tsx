"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { catalog } from "../docs/catalog";
import { play } from "../sound/sound";
import { still } from "../scrub";
import { Heading } from "./heading";
import { cutFor, mountWand, type Wand } from "./wand-engine";
import s from "./shop.module.css";
import h from "./home.module.css";

const stock = catalog.filter(({ group }) => group !== "Signature" && group !== "Effects");
const leathers: Record<string, string> = {
	Actions: "#6b2320", Forms: "#1f3f56", Navigation: "#33482f", Overlays: "#6a4520",
	Data: "#28363f", Feedback: "#7a3a1d", Surfaces: "#4a3626",
};
const woods = ["Walnut", "Bog oak", "Ash", "Cherry", "Birch"];

/* Eighteen piles of uneven height: they fill rows of nine, six, three or two. */
const heights = [4, 3, 5, 3, 4, 4, 2, 5, 3, 4, 5, 4, 3, 4, 5, 2, 4, 4];
const piles: (typeof stock)[] = [];
heights.reduce((from, height, n) => {
	const to = n === heights.length - 1 ? stock.length : from + height;
	piles.push(stock.slice(from, to));
	return to;
}, 0);

export function WandShop() {
	const [chosen, setChosen] = useState(() => stock.findIndex(({ slug }) => slug === "combobox"));
	const [drawn, setDrawn] = useState(false);
	const canvas = useRef<HTMLCanvasElement>(null);
	const shop = useRef<HTMLElement>(null);
	const wall = useRef<HTMLDivElement>(null);
	const shelves = useRef<HTMLDivElement>(null);
	const boxes = useRef<(HTMLButtonElement | null)[]>([]);
	const wand = useRef<Wand | null>(null);
	const piece = stock[chosen];
	const cut = cutFor(piece.slug);

	useEffect(() => {
		if (!canvas.current) return;
		wand.current = mountWand(canvas.current, cutFor(stock[chosen].slug), still(), (x, y, power) => {
			shop.current?.style.setProperty("--power", Math.min(3.4, power).toFixed(2));
		});
		setDrawn(Boolean(wand.current));
		return () => {
			wand.current?.dispose();
			wand.current = null;
		};
	}, []);

	// On a phone the shelves slide sideways: bring the box to the middle.
	const slideTo = (index: number, behavior: ScrollBehavior) => {
		const row = shelves.current, pile = boxes.current[index]?.parentElement;
		if (row && pile && row.scrollWidth > row.clientWidth + 1)
			row.scrollTo({ left: pile.offsetLeft - (row.clientWidth - pile.offsetWidth) / 2, behavior });
	};
	useEffect(() => slideTo(stock.findIndex(({ slug }) => slug === "combobox"), "instant"), []);

	// The pointer carries a light along the shelves.
	useEffect(() => {
		const element = wall.current;
		if (!element || still()) return;
		let frame = 0, x = 0.5, y = 0.25, goalX = 0.5, goalY = 0.25, seen = false;
		const step = () => {
			frame = 0;
			x += (goalX - x) * 0.14;
			y += (goalY - y) * 0.14;
			element.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
			element.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
			if (seen && Math.abs(goalX - x) + Math.abs(goalY - y) > 0.001) frame = requestAnimationFrame(step);
		};
		const move = (event: PointerEvent) => {
			if (!seen) return;
			const box = element.getBoundingClientRect();
			goalX = (event.clientX - box.left) / box.width;
			goalY = Math.max(-0.1, Math.min(1.1, (event.clientY - box.top) / box.height));
			frame ||= requestAnimationFrame(step);
		};
		// Without a pointer, the light stays with whoever is looking.
		const touch = matchMedia("(pointer: coarse)").matches;
		const listening = touch && !matchMedia("(max-width: 760px)").matches;
		const read = () => {
			if (!seen) return;
			const box = element.getBoundingClientRect();
			goalY = Math.max(0, Math.min(1, (innerHeight * 0.55 - box.top) / box.height));
			frame ||= requestAnimationFrame(step);
		};
		const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (listening) read(); });
		sight.observe(element);
		// On phones the light is painted in place.
		if (listening) addEventListener("scroll", read, { passive: true });
		else if (!touch) addEventListener("pointermove", move, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			sight.disconnect();
			removeEventListener("pointermove", move);
			removeEventListener("scroll", read);
		};
	}, []);

	const choose = (index: number) => {
		setChosen(index);
		play("wand");
		wand.current?.choose(cutFor(stock[index].slug));
		slideTo(index, still() ? "instant" : "smooth");
	};
	const another = () => {
		const step = 1 + Math.floor(Math.random() * (stock.length - 1));
		choose((chosen + step) % stock.length);
	};
	// One stop for the Tab key. The arrows walk along the boxes.
	const walk = (event: KeyboardEvent) => {
		const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
		if (!by) return;
		event.preventDefault();
		const reachable = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button")].filter((box) => box.offsetParent);
		const now = reachable.indexOf(document.activeElement as HTMLButtonElement);
		reachable[(now + by + reachable.length) % reachable.length]?.focus();
	};

	let count = -1;
	return (
		<section className={`${h.cabinet} ${s.shop}`} id="everyday" ref={shop} aria-labelledby="everyday-heading" data-folio-surface="ink">
			<Heading id="everyday-heading" title="The component chooses you." note={`${stock.length} more, for the working day. Take down a box and see what lights up.`} />
			<div className={s.counter}>
				<div className={s.ticket} aria-live="polite">
					<p>{piece.group} · {woods[cut.wood]}, {(cut.length * 13).toFixed(1)} inches</p>
					<h3 key={piece.slug}>{piece.title}</h3>
					<p>{piece.description}</p>
				</div>
				<div className={s.actions}>
					<SpellworkButton onClick={another}>Try another</SpellworkButton>
					<Link href={piece.href}>See {piece.title}</Link>
				</div>
				<canvas ref={canvas} className={s.wand} data-drawn={drawn || undefined} aria-hidden="true" />
			</div>
			<div className={s.wall} ref={wall} role="group" aria-label="Boxes on the shelves" onKeyDown={walk}>
				<div className={s.shelves} ref={shelves}>
					{piles.map((pile, n) => (
						<div className={s.pile} key={n}>
							{pile.map((entry, i) => {
								const index = ++count;
								const tilt = ((index * 37) % 11) - 5;
								return (
									<button
										type="button"
										key={entry.slug}
										ref={(node) => { boxes.current[index] = node; }}
										className={s.box}
										aria-pressed={index === chosen}
										tabIndex={index === chosen ? 0 : -1}
										onClick={() => choose(index)}
										style={{
											"--hide": leathers[entry.group] ?? "#4a3626",
											"--shift": `${((index * 53) % 13) - 6}px`,
											"--turn": `${i === 0 ? tilt * 0.22 : 0}deg`,
											"--wide": `${90 + ((index * 29) % 11)}%`,
										} as CSSProperties}
									>
										<span>{entry.title}</span>
									</button>
								);
							})}
						</div>
					))}
				</div>
			</div>
			<p className={s.all}><Link href="/spellwork/docs">Browse all {catalog.length} components</Link></p>
		</section>
	);
}
