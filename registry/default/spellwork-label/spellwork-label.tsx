import type { ComponentProps } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkLabel(props: ComponentProps<"label">) {
	return (
		<span className="spellwork-ui">
			<label
				{...props}
				className={["sw-label", props.className].filter(Boolean).join(" ")}
			/>
		</span>
	);
}
