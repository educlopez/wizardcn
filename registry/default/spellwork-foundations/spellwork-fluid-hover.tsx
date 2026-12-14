"use client";
import { useEffect, useRef, type ReactNode } from "react";
import "./spellwork-foundations.css";

/** Paints one travelling highlight behind existing links or buttons. Never moves focus or retargets a click. */
export function SpellworkFluidHover({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const container = useRef<HTMLDivElement>(null);
	const field = useRef<HTMLSpanElement>(null);
	const pointer = useRef<HTMLElement | null>(null);
	const keyboard = useRef<HTMLElement | null>(null);
	function find(target: EventTarget | null) {
		if (!(target instanceof HTMLElement || target instanceof SVGElement))
			return null;
		const item = target.closest<HTMLElement>("[data-sw-hover-item]");
		return item &&
			container.current?.contains(item) &&
			!item.closest("[disabled], [aria-disabled='true']")
			? item
			: null;
	}
	function paint() {
		const root = container.current,
			halo = field.current,
			item = pointer.current ?? keyboard.current;
		if (!root || !halo) return;
		if (!item || !root.contains(item)) {
			delete halo.dataset.visible;
			return;
		}
		const from = root.getBoundingClientRect(),
			to = item.getBoundingClientRect();
		const x = to.left - from.left + root.scrollLeft - root.clientLeft;
		const y = to.top - from.top + root.scrollTop - root.clientTop;
		halo.style.translate = x + "px " + y + "px";
		halo.style.width = to.width + "px";
		halo.style.height = to.height + "px";
		halo.dataset.visible = "";
		halo.dataset.source = pointer.current ? "pointer" : "keyboard";
	}
	useEffect(() => {
		if (!container.current) return;
		const observer = new ResizeObserver(paint);
		observer.observe(container.current);
		window.addEventListener("resize", paint);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", paint);
		};
	}, []);
	return (
		<div
			ref={container}
			className={["sw-hover-track", className].filter(Boolean).join(" ")}
			onPointerOver={(event) => {
				if (
					event.pointerType !== "mouse" ||
					!matchMedia("(hover: hover) and (pointer: fine)").matches
				)
					return;
				const node = find(event.target);
				if (pointer.current === node) return;
				pointer.current = node;
				paint();
			}}
			onPointerLeave={() => {
				pointer.current = null;
				paint();
			}}
			onFocus={(event) => {
				keyboard.current = find(event.target);
				pointer.current = null;
				paint();
			}}
			onBlur={(event) => {
				keyboard.current = find(event.relatedTarget);
				paint();
			}}
		>
			<span ref={field} className="sw-hover-track-light" aria-hidden="true" />
			{children}
		</div>
	);
}
