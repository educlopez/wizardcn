"use client";

import { useCallback, useRef } from "react";
import { CloisterMap } from "../signature/floor-plan";
import { scrub } from "../scrub";
import s from "./home.module.css";

/** The map holds still in the window while scrolling unfolds it and lets the ink through. */
export function UnfoldingMap() {
	const track = useRef<HTMLDivElement>(null);
	const pinned = useRef<HTMLDivElement>(null);
	const opening = useCallback((set: (progress: number) => void) => {
		const outer = track.current, inner = pinned.current;
		if (!outer || !inner) return () => undefined;
		return scrub(outer, set, {
			from: matchMedia("(min-width: 761px)").matches ? 0.3 : 0.72,
			to: 0.12,
			hold: () => (outer.offsetHeight - inner.offsetHeight) * 0.82,
		});
	}, []);
	return (
		<div className={s.track} ref={track}>
			<div className={s.pinned} ref={pinned}>
				<CloisterMap bare opening={opening} />
			</div>
			<span className={s.unfolded} id="unfolded" tabIndex={-1} />
		</div>
	);
}
