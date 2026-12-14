"use client";
import * as Popover from "@radix-ui/react-popover";
import type { ReactNode } from "react";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkPopover({
	label,
	title,
	children,
	container,
	open,
	onOpenChange,
}: {
	label: string;
	title: string;
	children: ReactNode;
	container?: HTMLElement | null;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
}) {
	const cast = useSpark();
	return (
		<Popover.Root open={open} onOpenChange={onOpenChange}>
			<Popover.Trigger asChild>
				<SpellworkButton quiet>{label}</SpellworkButton>
			</Popover.Trigger>
			<Popover.Portal container={container}>
				<div className="spellwork-ui">
					<Popover.Content
						sideOffset={8}
						align="start"
						aria-label={title}
						className="sw-surface sw-float sw-note-popover"
						onOpenAutoFocus={(event) =>
							cast.current?.(event.currentTarget as HTMLDivElement, "leaf", {
								tone: "wax",
							})
						}
					>
						<strong className="sw-title">{title}</strong>
						<div style={{ margin: ".45rem 0" }}>{children}</div>
						<Popover.Close asChild>
							<SpellworkButton quiet>Done</SpellworkButton>
						</Popover.Close>
					</Popover.Content>
				</div>
			</Popover.Portal>
		</Popover.Root>
	);
}
