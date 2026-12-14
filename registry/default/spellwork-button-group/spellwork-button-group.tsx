import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkButtonGroup({
	label,
	children,
	orientation = "horizontal",
}: {
	label: string;
	children: ReactNode;
	orientation?: "horizontal" | "vertical";
}) {
	return (
		<div className="spellwork-ui">
			<div
				className="sw-button-group"
				role="group"
				aria-label={label}
				data-orientation={orientation}
			>
				{children}
			</div>
		</div>
	);
}
