"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { scrub, still } from "../scrub";
import s from "./home.module.css";

/** A chapter heading whose words soak in like ink as it scrolls into view. */
export function Heading({ id, title, note }: { id: string; title: string; note: string }) {
	const ref = useRef<HTMLElement>(null);
	useInk(ref);
	const words = title.split(" ");
	return (
		<header className={s.heading} ref={ref} style={{ "--count": words.length + 2 } as CSSProperties}>
			<h2 id={id}>
				{words.map((word, i) => (
					<span key={i}><span className={s.blot} style={{ "--i": i } as CSSProperties}>{word}</span>{" "}</span>
				))}
			</h2>
			<p className={s.blot} style={{ "--i": words.length } as CSSProperties}>{note}</p>
		</header>
	);
}

/** Drives --ink on an element. Everything in it marked as a blot follows. */
export function useInk(ref: React.RefObject<HTMLElement | null>, from = 0.94, to = 0.56) {
	useEffect(() => {
		const element = ref.current;
		if (!element || still()) return;
		const stop = scrub(element, (ink) => {
			element.style.setProperty("--ink", ink.toFixed(3));
			element.toggleAttribute("data-wet", ink < 1);
		}, { from, to });
		return () => {
			stop();
			element.style.removeProperty("--ink");
			element.removeAttribute("data-wet");
		};
	}, [ref, from, to]);
}
