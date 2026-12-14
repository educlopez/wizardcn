"use client";
import { useRef, type ComponentProps } from "react";
import { useSpellworkScroll } from "../spellwork-foundations/spellwork-scroll";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkTable({
	caption,
	children,
	className,
	...props
}: ComponentProps<"table"> & { caption: string }) {
	const viewport = useRef<HTMLDivElement>(null);
	useSpellworkScroll(viewport, "x");
	return (
		<div className="spellwork-ui" style={{ width: "100%", minWidth: 0 }}>
			<div
				className="sw-table-frame sw-surface sw-scrollbar sw-scroll-edges"
				data-sw-axis="x"
				ref={viewport}
				role="region"
				aria-label={caption}
				tabIndex={0}
			>
				<table
					{...props}
					className={["sw-table", className].filter(Boolean).join(" ")}
				>
					<caption>{caption}</caption>
					{children}
				</table>
			</div>
		</div>
	);
}
