"use client";
import type { ReactNode, ComponentProps } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkCollapsible({
	label,
	children,
	onToggle,
	...props
}: ComponentProps<"details"> & { label: ReactNode }) {
	return (
		<div className="spellwork-ui">
			<details
				{...props}
				className={["sw-collapsible", props.className]
					.filter(Boolean)
					.join(" ")}
				onToggle={onToggle}
			>
				<summary>
					<span className="sw-disclosure-notch" aria-hidden="true" />
					{label}
				</summary>
				<div>{children}</div>
			</details>
		</div>
	);
}
