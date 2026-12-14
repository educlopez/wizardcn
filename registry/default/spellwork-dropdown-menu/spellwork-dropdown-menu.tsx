"use client";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { SpellworkButton } from "../spellwork-button/spellwork-button";

export function SpellworkDropdownMenu({
	label,
	items,
	container,
}: {
	label: string;
	items: readonly {
		id: string;
		label: string;
		disabled?: boolean;
		onSelect: () => void;
	}[];
	container?: HTMLElement | null;
}) {
	return (
		<Menu.Root>
			<Menu.Trigger asChild>
				<SpellworkButton quiet>{label}</SpellworkButton>
			</Menu.Trigger>
			<Menu.Portal container={container}>
				<div className="spellwork-ui">
					<Menu.Content
						align="start"
						sideOffset={7}
						className="sw-surface sw-float sw-menu"
					>
						{items.map((i) => (
							<Menu.Item key={i.id} disabled={i.disabled} onSelect={i.onSelect}>
								{i.label}
							</Menu.Item>
						))}
					</Menu.Content>
				</div>
			</Menu.Portal>
		</Menu.Root>
	);
}
