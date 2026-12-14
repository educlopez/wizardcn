"use client";
import * as Bar from "@radix-ui/react-menubar";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkMenubar({
	label,
	menus,
}: {
	label: string;
	menus: readonly {
		id: string;
		label: string;
		items: readonly {
			id: string;
			label: string;
			disabled?: boolean;
			onSelect: () => void;
		}[];
	}[];
}) {
	return (
		<div className="spellwork-ui">
			<Bar.Root className="sw-surface sw-inline sw-menu-bar" aria-label={label}>
				{menus.map((menu) => (
					<Bar.Menu key={menu.id} value={menu.id}>
						<Bar.Trigger className="sw-tab">{menu.label}</Bar.Trigger>
						<Bar.Portal>
							<div className="spellwork-ui">
								<Bar.Content
									className="sw-surface sw-float sw-menu"
									align="start"
									sideOffset={6}
								>
									{menu.items.map((item) => (
										<Bar.Item
											key={item.id}
											disabled={item.disabled}
											onSelect={item.onSelect}
										>
											{item.label}
										</Bar.Item>
									))}
								</Bar.Content>
							</div>
						</Bar.Portal>
					</Bar.Menu>
				))}
			</Bar.Root>
		</div>
	);
}
