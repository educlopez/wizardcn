import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkMarker({
	children,
	tone = "gold",
}: {
	children: ReactNode;
	tone?: "gold" | "lilac" | "mint";
}) {
	return (
		<span className="spellwork-ui">
			<mark className="sw-marker" data-tone={tone}>
				{children}
			</mark>
		</span>
	);
}
