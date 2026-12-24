"use client";

import { useSyncExternalStore } from "react";
import type { Sound } from "./engine";

const KEY = "wizardcn-sound";
let on: boolean | undefined;
const listeners = new Set<() => void>();
const listen = (listener: () => void) => {
	listeners.add(listener);
	return () => { listeners.delete(listener); };
};
const read = () => {
	if (on === undefined) try { on = localStorage.getItem(KEY) === "on"; } catch { on = false; }
	return on;
};
const engine = () => import("./engine");

export function setSound(next: boolean) {
	on = next;
	try { localStorage.setItem(KEY, next ? "on" : "off"); } catch { /* It still works for this visit. */ }
	for (const listener of listeners) listener();
	if (next) void engine().then(({ sing }) => sing("chime"));
}

/** Whether the site makes a sound. It starts silent, and the choice is kept. */
export const useSound = () => useSyncExternalStore(listen, read, () => false);

const last = new Map<Sound, number>();
/** Plays a sound if they are on. `rest` keeps quick repeats apart, in milliseconds. */
export function play(sound: Sound, amount?: number, rest = 0) {
	if (!read()) return;
	const now = performance.now();
	if (now - (last.get(sound) ?? -Infinity) < rest) return;
	last.set(sound, now);
	void engine().then(({ sing }) => sing(sound, amount));
}
