"use client";
import type { PointerEvent, ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkEmpty({
	title,
	description,
	action,
}: {
	title: string;
	description?: string;
	action?: ReactNode;
}) {
	function follow(event: PointerEvent<SVGSVGElement>) {
		if (
			event.pointerType !== "mouse" ||
			!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)")
				.matches
		)
			return;
		const art = event.currentTarget,
			box = art.getBoundingClientRect();
		art.style.setProperty(
			"--sw-quill-x",
			((event.clientX - box.left) / box.width - 0.5) * 16 + "px",
		);
		art.style.setProperty(
			"--sw-quill-y",
			((event.clientY - box.top) / box.height - 0.5) * 13 - 8 + "px",
		);
	}
	return (
		<div className="spellwork-ui">
			<div className="sw-surface sw-empty">
				<svg
					className="sw-empty-illustration"
					onPointerMove={follow}
					onPointerLeave={(event) => {
						event.currentTarget.style.removeProperty("--sw-quill-x");
						event.currentTarget.style.removeProperty("--sw-quill-y");
					}}
					aria-hidden="true"
					width="170"
					height="100"
					viewBox="0 0 170 100"
					fill="none"
					stroke="#f4c593"
				>
					<ellipse
						cx="84"
						cy="87"
						rx="60"
						ry="8"
						stroke="#7f94a0"
						stroke-dasharray="2 5"
					/>
					<g className="sw-empty-fold">
						<path d="M44 59 58 45h56l13 14-7 25H51Z" fill="#21333e" />
						<path d="M44 59h83l-12 17H56Z" fill="#122029" />
						<path d="M68 64h34m-39 6h44" stroke="#8ea5b2" />
					</g>
					<g className="sw-empty-quill">
						<path
							d="M80 60q5-23 27-35 10-5 18-14-2 17-11 24l5 1-10 10q-11 11-27 10Z"
							fill="#7f9cac"
						/>
						<path d="M77 67q12-25 43-49M89 47l3-9m4 5 11-5" />
					</g>
					<g className="sw-empty-motes" fill="#ffd7a3" stroke="none">
						<path d="M38 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm87 11 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" />
						<circle cx="55" cy="28" r="2" />
						<circle cx="134" cy="30" r="1.5" />
					</g>
				</svg>
				<strong className="sw-title">{title}</strong>
				{description && <p className="sw-muted">{description}</p>}
				{action && <div>{action}</div>}
			</div>
		</div>
	);
}
