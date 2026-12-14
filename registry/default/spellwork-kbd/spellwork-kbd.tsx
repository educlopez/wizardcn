import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkKbd({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<span className="spellwork-ui">
			<kbd className={["sw-kbd", className].filter(Boolean).join(" ")}>
				{children}
			</kbd>
		</span>
	);
}
