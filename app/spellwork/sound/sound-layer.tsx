"use client";

import { useEffect } from "react";
import { play, setSound, useSound } from "./sound";
import s from "./sound.module.css";

/** Listens to the whole page and gives each material its sound. The components stay silent on their own. */
function hear() {
	const ended = new AbortController();
	const on = (type: string, listener: (target: Element, event: Event) => void) =>
		document.addEventListener(type, (event) => {
			if (event.target instanceof Element) listener(event.target, event);
		}, { capture: true, signal: ended.signal });

	on("click", (target) => {
		if (target.closest(":disabled, [aria-disabled='true']")) return;
		if (target.closest(".charm-button")) play("press");
		else if (target.closest("[role='tab'], .sw-latched-toggle, .sw-toggle-group button, [role='option'], [role^='menuitem']")) play("latch");
		else if (target.closest("[aria-haspopup], [aria-expanded], summary")) play("paper");
	});
	on("change", (target) => {
		if (target.matches("[role='switch']")) play("latch");
		else if (target.matches("input[type='checkbox'], input[type='radio']")) play("stamp");
		else if (target.matches("select")) play("latch");
	});
	on("input", (target) => {
		if (target.matches("input[type='range']")) {
			const { value, min, max } = target as HTMLInputElement;
			const low = Number(min || 0), amount = (Number(value) - low) / (Number(max || 100) - low || 1);
			play(target.closest("[data-sound='pour']") ? "pour" : "glass", amount, 55);
		} else if (target.matches("textarea, input:not([type='checkbox'], [type='radio'], [type='file'], [type='color'])")) play("nib", undefined, 40);
	});
	return () => ended.abort();
}

export function SoundSwitch() {
	const sound = useSound();
	useEffect(() => (sound ? hear() : undefined), [sound]);
	return (
		<button type="button" className={s.sound} aria-pressed={sound} aria-label="Sound" title={sound ? "Sound on" : "Sound off"} onClick={() => setSound(!sound)}>
			<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M3 8v4h3l4 3V5L6 8H3Z" />
				<path d={sound ? "M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" : "m13 8 4 4m0-4-4 4"} />
			</svg>
		</button>
	);
}
