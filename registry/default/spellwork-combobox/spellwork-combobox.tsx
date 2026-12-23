"use client";
import { useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { Command } from "cmdk";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkCombobox({
	label,
	options,
	value,
	onValueChange,
}: {
	label: string;
	options: readonly { value: string; label: string; disabled?: boolean }[];
	value?: string;
	onValueChange: (value: string) => void;
}) {
	const [open, setOpen] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null),
		cast = useSpark();
	const selected = options.find((option) => option.value === value)?.label;
	return (
		<Popover.Root open={open} onOpenChange={setOpen}>
			<span className="spellwork-ui" style={{ display: "block", inlineSize: "100%" }}>
			<Popover.Trigger asChild>
				<button
					ref={trigger}
					type="button"
					className="sw-combobox-trigger"
					aria-label={selected ? label + ": " + selected : label}
				>
					{selected ?? label}
				</button>
			</Popover.Trigger>
			</span>
			<Popover.Portal>
				<div className="spellwork-ui">
					<Popover.Content
						className="sw-surface sw-float"
						style={{
							inlineSize: "max(var(--radix-popover-trigger-width), 14rem)",
							maxInlineSize: "calc(100vw - 1rem)",
						}}
						align="start"
						sideOffset={7}
						aria-label={label}
					>
						<Command label={label} className="sw-command">
							<Command.Input placeholder="Filter options…" />
							<Command.List>
								<Command.Empty>No matching options.</Command.Empty>
								{options.map((option) => (
									<Command.Item
										key={option.value}
										value={option.label + " " + option.value}
										disabled={option.disabled}
										onSelect={() => {
											if (option.value !== value)
												cast.current?.(trigger.current, "rune", {
													tone: "ink",
												});
											onValueChange(option.value);
											setOpen(false);
										}}
									>
										{option.label}
										{option.value === value && (
											<span className="sw-current">Current</span>
										)}
									</Command.Item>
								))}
							</Command.List>
						</Command>
					</Popover.Content>
				</div>
			</Popover.Portal>
		</Popover.Root>
	);
}
