"use client";
import { useRef, useState, type ReactNode } from "react";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkCarousel({
	label,
	slides,
}: {
	label: string;
	slides: readonly { id: string; content: ReactNode }[];
}) {
	const [index, setIndex] = useState(0);
	const plate = useRef<HTMLDivElement>(null),
		cast = useSpark();
	if (!slides.length) return null;
	const current = Math.min(index, slides.length - 1);
	function browse(direction: -1 | 1) {
		const next = current + direction;
		if (next < 0 || next >= slides.length) return;
		setIndex(next);
		cast.current?.(plate.current, "leaf", {
			tone: "prism",
			reverse: direction < 0,
		});
	}
	return (
		<section
			className="spellwork-ui"
			aria-label={label}
			aria-roledescription="carousel"
		>
			<div ref={plate} className="sw-surface sw-carousel">
				<div
					className="sw-carousel-slide"
					key={slides[current].id}
					role="group"
					aria-roledescription="slide"
					aria-label={`${current + 1} of ${slides.length}`}
				>
					{slides[current].content}
				</div>
				<div className="sw-inline">
					<button
						type="button"
						className="sw-tab"
						aria-disabled={current === 0}
						onClick={() => browse(-1)}
					>
						Previous
					</button>
					<span className="sw-muted" role="status">
						{current + 1} / {slides.length}
					</span>
					<button
						type="button"
						className="sw-tab"
						aria-disabled={current === slides.length - 1}
						onClick={() => browse(1)}
					>
						Next
					</button>
				</div>
			</div>
		</section>
	);
}
