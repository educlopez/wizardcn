"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { catalog } from "../docs/catalog";
import { scrub, still } from "../scrub";
import s from "./home.module.css";

const Reader = lazy(() => import("../docs/book-reader"));
const first = catalog.findIndex(({ slug }) => slug === "slider");

/** Arrives shut. Scrolling swings the cover over the spine, and then the pages can be turned. */
export function InlineSpellbook() {
	const frame = useRef<HTMLDivElement>(null);
	const [near, setNear] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const element = frame.current;
		if (!element) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setNear(true);
			observer.disconnect();
		}, { rootMargin: "700px" });
		observer.observe(element);
		if (still()) {
			setOpen(true);
			return () => observer.disconnect();
		}
		const stop = scrub(element, (progress) => {
			const eased = progress * progress * (3 - 2 * progress);
			element.style.setProperty("--open", eased.toFixed(4));
			element.dataset.cover = progress >= 1 ? "open" : eased > 0.5 ? "falling" : "shut";
			setOpen(progress >= 1);
		}, { from: 0.86, to: 0.24 });
		return () => {
			observer.disconnect();
			stop();
		};
	}, []);

	return (
		<div className={s.volume} ref={frame}>
			<div className={s.tome}>
				<div className={s.leaves}>
					{near && (
						<Suspense fallback={<p role="status">Opening the book…</p>}>
							<Reader initial={first} held={!open} />
						</Suspense>
					)}
				</div>
				<div className={s.cover} aria-hidden="true">
					<div className={s.board}>
						<img src="/spellwork/art/wizardcn-mark.svg" alt="" width="120" height="120" />
						<span>Spellbook</span>
					</div>
					<div className={s.endpaper} />
				</div>
			</div>
		</div>
	);
}
