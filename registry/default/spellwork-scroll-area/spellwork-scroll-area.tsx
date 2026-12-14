"use client";
import { useRef, type ReactNode, type CSSProperties } from "react";
import { useSpellworkScroll } from "../spellwork-foundations/spellwork-scroll";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkScrollArea({
	children,
	label,
	height = "14rem",
}: {
	children: ReactNode;
	label: string;
	height?: CSSProperties["maxHeight"];
}) {
	const viewport = useRef<HTMLDivElement>(null);
	useSpellworkScroll(viewport);
	return (
		<div
			className="spellwork-ui sw-scroll-wrap"
			style={{ width: "100%", minWidth: 0 }}
		>
			<div
				className="sw-surface sw-scroll-area sw-scrollbar sw-scroll-edges"
				ref={viewport}
				data-sw-axis="y"
				tabIndex={0}
				role="region"
				aria-label={label}
				style={{ maxHeight: height }}
			>
				{children}
			</div>
		</div>
	);
}
