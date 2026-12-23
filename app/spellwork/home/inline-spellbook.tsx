"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { catalog } from "../docs/catalog";
import { scrub } from "../scrub";
import s from "./home.module.css";

const Reader = lazy(() => import("../docs/book-reader"));
const first = catalog.findIndex(({ slug }) => slug === "slider");

/** Arrives shut and waits in the window while scrolling opens it. */
export function InlineSpellbook() {
	const track = useRef<HTMLDivElement>(null);
	const volume = useRef<HTMLDivElement>(null);
	const [near, setNear] = useState(false);

	useEffect(() => {
		if (!track.current) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setNear(true);
			observer.disconnect();
		}, { rootMargin: "900px" });
		observer.observe(track.current);
		return () => observer.disconnect();
	}, []);

	const opening = useCallback((set: (progress: number) => void) => {
		const outer = track.current, inner = volume.current;
		if (!outer || !inner) return () => undefined;
		return scrub(outer, set, {
			from: 0.36,
			to: 0.16,
			hold: () => (outer.offsetHeight - inner.offsetHeight) * 0.86,
		});
	}, []);

	return (
		<div className={s.bookTrack} ref={track}>
			<div className={s.volume} ref={volume}>
				{near && (
					<Suspense fallback={<p role="status">Opening the book…</p>}>
						<Reader initial={first} opening={opening} />
					</Suspense>
				)}
			</div>
		</div>
	);
}
