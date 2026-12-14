"use client";
import { useEffect, type RefObject } from "react";
import "./spellwork-foundations.css";

/** Marks the edges with more content, without replacing the platform scrollbar. */
export function useSpellworkScroll<T extends HTMLElement>(
	ref: RefObject<T | null>,
	axis: "x" | "y" | "both" = "y",
	enabled = true,
) {
	useEffect(() => {
		const el = ref.current;
		if (!el || !enabled) return;
		let frame = 0;
		const measure = () => {
			function edges(node: HTMLElement, horizontal: boolean, prefix: string) {
				const available = horizontal
					? node.scrollWidth - node.clientWidth
					: node.scrollHeight - node.clientHeight;
				const rtl = horizontal && getComputedStyle(node).direction === "rtl";
				const position = horizontal
					? Math.abs(node.scrollLeft)
					: node.scrollTop;
				node.toggleAttribute(
					prefix + "start",
					rtl ? position < available - 2 : position > 2,
				);
				node.toggleAttribute(
					prefix + "end",
					rtl ? position > 2 : position < available - 2,
				);
			}
			if (axis === "both") {
				edges(el, true, "data-sw-more-x-");
				edges(el, false, "data-sw-more-y-");
			} else edges(el, axis === "x", "data-sw-more-");
		};
		const update = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				measure();
			});
		};
		const size = new ResizeObserver(update);
		const observe = () => {
			size.disconnect();
			size.observe(el);
			for (const child of el.children) size.observe(child);
			update();
		};
		const changes = new MutationObserver(observe);
		changes.observe(el, {
			childList: true,
			characterData: true,
			subtree: true,
		});
		el.addEventListener("scroll", update, { passive: true });
		observe();
		return () => {
			cancelAnimationFrame(frame);
			size.disconnect();
			changes.disconnect();
			el.removeEventListener("scroll", update);
			el.removeAttribute("data-sw-more-start");
			el.removeAttribute("data-sw-more-end");
			for (const name of ["x-start", "x-end", "y-start", "y-end"])
				el.removeAttribute("data-sw-more-" + name);
		};
	}, [axis, enabled, ref]);
}
