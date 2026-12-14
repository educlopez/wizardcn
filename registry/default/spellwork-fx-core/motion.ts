"use client";
import { useSyncExternalStore } from "react";

function mayAnimate() {
	return (
		!matchMedia("(prefers-reduced-motion: reduce)").matches &&
		!matchMedia("(forced-colors: active)").matches &&
		!document.hidden
	);
}
function subscribe(update: () => void) {
	const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
		contrast = matchMedia("(forced-colors: active)");
	reduce.addEventListener("change", update);
	contrast.addEventListener("change", update);
	document.addEventListener("visibilitychange", update);
	return () => {
		reduce.removeEventListener("change", update);
		contrast.removeEventListener("change", update);
		document.removeEventListener("visibilitychange", update);
	};
}
export function useSpellworkMotion() {
	return useSyncExternalStore(subscribe, mayAnimate, () => false);
}
