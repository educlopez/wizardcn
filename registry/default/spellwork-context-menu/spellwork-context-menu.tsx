"use client";
import * as Menu from "@radix-ui/react-context-menu";
import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkContextMenu({
	label,
	children,
	items,
}: {
	label: string;
	children: ReactNode;
	items: readonly {
		id: string;
		label: string;
		disabled?: boolean;
		onSelect: () => void;
	}[];
}) {
	return (
		<div className="spellwork-ui">
			<Menu.Root>
				<Menu.Trigger asChild>
					<button
						className="sw-context"
						type="button"
						aria-label={label}
						aria-haspopup="menu"
						onClick={(event) => {
							const target = event.currentTarget,
								box = target.getBoundingClientRect();
							target.dispatchEvent(
								new MouseEvent("contextmenu", {
									bubbles: true,
									cancelable: true,
									clientX: box.left + box.width / 2,
									clientY: box.top + box.height / 2,
								}),
							);
						}}
					>
						{children}
					</button>
				</Menu.Trigger>
				<Menu.Portal>
					<div className="spellwork-ui">
						<Menu.Content
							className="sw-surface sw-float sw-menu"
							aria-label={label}
						>
							{items.map((item) => (
								<Menu.Item
									key={item.id}
									disabled={item.disabled}
									onSelect={item.onSelect}
								>
									{item.label}
								</Menu.Item>
							))}
						</Menu.Content>
					</div>
				</Menu.Portal>
			</Menu.Root>
		</div>
	);
}
