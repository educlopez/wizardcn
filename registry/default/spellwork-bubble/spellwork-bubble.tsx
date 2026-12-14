import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkBubble({
	children,
	align = "start",
	tone = "default",
}: {
	children: ReactNode;
	align?: "start" | "end";
	tone?: "default" | "muted" | "danger";
}) {
	return (
		<div
			className="spellwork-ui"
			style={{
				display: "flex",
				justifyContent: align === "start" ? "flex-start" : "flex-end",
			}}
		>
			<div className="sw-surface sw-bubble" data-tone={tone} data-align={align}>
				{children}
			</div>
		</div>
	);
}
