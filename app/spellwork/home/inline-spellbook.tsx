"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { catalog } from "../docs/catalog";
import s from "./home.module.css";

const Reader = lazy(() => import("../docs/book-reader"));
const first = catalog.findIndex(({ slug }) => slug === "potion-meter");

export function InlineSpellbook() {
	const frame = useRef<HTMLDivElement>(null);
	const [near, setNear] = useState(false);

	useEffect(() => {
		if (!frame.current) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setNear(true);
			observer.disconnect();
		}, { rootMargin: "150px" });
		observer.observe(frame.current);
		return () => observer.disconnect();
	}, []);

	return (
		<div className={s.volume} ref={frame}>
			{near && (
				<Suspense fallback={<p role="status">Opening the book…</p>}>
					<Reader initial={first} />
				</Suspense>
			)}
		</div>
	);
}
