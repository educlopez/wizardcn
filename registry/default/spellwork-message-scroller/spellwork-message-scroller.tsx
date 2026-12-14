"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
import { useSpellworkScroll } from "../spellwork-foundations/spellwork-scroll";
export function SpellworkMessageScroller({
	children,
	label = "Messages",
	height = "14rem",
	follow = true,
}: {
	children: ReactNode;
	label?: string;
	height?: string;
	follow?: boolean;
}) {
	const viewport = useRef<HTMLDivElement>(null),
		atEnd = useRef(true);
	const [showJump, setShowJump] = useState(false);
	useSpellworkScroll(viewport);
	const scroll = () => {
		const v = viewport.current;
		if (v) v.scrollTop = v.scrollHeight;
	};
	const read = () => {
		const v = viewport.current;
		if (!v) return;
		atEnd.current = v.scrollHeight - v.clientHeight - v.scrollTop < 21;
		setShowJump(!atEnd.current);
	};
	useLayoutEffect(() => {
		if (follow && atEnd.current) scroll();
		read();
	}, [children, follow]);
	return (
		<div className="spellwork-ui">
			<div className="sw-surface sw-scroller">
				<div
					className="sw-scroll-area sw-scrollbar sw-scroll-edges"
					data-sw-axis="y"
					style={{ maxHeight: height }}
					ref={viewport}
					tabIndex={0}
					role="log"
					aria-label={label}
					onScroll={read}
				>
					{children}
				</div>
				{showJump && (
					<button
						type="button"
						className="sw-tab"
						onClick={() => {
							scroll();
							read();
							viewport.current?.focus({ preventScroll: true });
						}}
					>
						Jump to latest
					</button>
				)}
			</div>
		</div>
	);
}
