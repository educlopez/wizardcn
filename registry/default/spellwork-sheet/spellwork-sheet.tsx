"use client";
import { Panel, type SpellworkPanelProps } from "../spellwork-core/panel";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
export function SpellworkSheet({
	side = "end",
	...props
}: Omit<SpellworkPanelProps, "renderButton"> & {
	side?: "start" | "end" | "bottom";
}) {
	return (
		<Panel
			{...props}
			drawer
			side={side}
			renderButton={(button) => <SpellworkButton quiet {...button} />}
		/>
	);
}
