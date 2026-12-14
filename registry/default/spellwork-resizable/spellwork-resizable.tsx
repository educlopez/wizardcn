"use client";
import { Group, Panel, Separator } from "react-resizable-panels";
import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkResizable({
	first,
	second,
	label = "Resize panels",
	orientation = "horizontal",
}: {
	first: ReactNode;
	second: ReactNode;
	label?: string;
	orientation?: "horizontal" | "vertical";
}) {
	return (
		<div className="spellwork-ui">
			<Group className="sw-surface sw-resize" orientation={orientation}>
				<Panel minSize="20%" defaultSize="42%">
					<div>{first}</div>
				</Panel>
				<Separator className="sw-grip" aria-label={label} />
				<Panel minSize="20%" defaultSize="58%">
					<div>{second}</div>
				</Panel>
			</Group>
		</div>
	);
}
