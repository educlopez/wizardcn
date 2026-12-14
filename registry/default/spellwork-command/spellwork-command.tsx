"use client";
import { Command } from "cmdk";
import { useRef } from "react";
import { useSpark } from "../spellwork-core/runtime";
export { Command as SpellworkCommandPrimitive };

export type SpellworkCommandAction = {
	id: string;
	label: string;
	keywords?: string[];
	onSelect: () => void;
};
export function SpellworkCommand({
	label,
	actions,
}: {
	label: string;
	actions: readonly SpellworkCommandAction[];
}) {
	const panel = useRef<HTMLDivElement>(null),
		cast = useSpark();
	return (
		<div className="spellwork-ui">
			<Command ref={panel} label={label} className="sw-surface sw-command">
				<Command.Input placeholder={label} />
				<Command.List>
					<Command.Empty>No matches.</Command.Empty>
					{actions.map((action) => (
						<Command.Item
							key={action.id}
							value={action.label + " " + action.id}
							keywords={action.keywords}
							onSelect={() => {
								cast.current?.(panel.current, "trace", { tone: "rails" });
								action.onSelect();
							}}
						>
							{action.label}
						</Command.Item>
					))}
				</Command.List>
			</Command>
		</div>
	);
}
