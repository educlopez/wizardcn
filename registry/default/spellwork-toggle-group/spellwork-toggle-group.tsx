"use client";
import { useState, type ReactNode } from "react";
import { SpellworkToggle } from "../spellwork-toggle/spellwork-toggle";
export function SpellworkToggleGroup({
	label,
	items,
	multiple = false,
	defaultValue = [],
	value,
	onValueChange,
}: {
	label: string;
	items: readonly {
		value: string;
		label: string;
		disabled?: boolean;
		icon?: ReactNode;
	}[];
	multiple?: boolean;
	defaultValue?: readonly string[];
	value?: readonly string[];
	onValueChange?: (value: readonly string[]) => void;
}) {
	const [local, setLocal] = useState(defaultValue),
		active = value ?? local;
	return (
		<div className="spellwork-ui">
			<div className="sw-toggle-group" role="group" aria-label={label}>
				{items.map((i) => (
					<SpellworkToggle
						key={i.value}
						disabled={i.disabled}
						ariaLabel={i.icon ? i.label : undefined}
						pressed={active.includes(i.value)}
						onPressedChange={(pressed) => {
							const next = pressed
								? multiple
									? [...active, i.value]
									: [i.value]
								: active.filter((v) => v !== i.value);
							if (value === undefined) setLocal(next);
							onValueChange?.(next);
						}}
					>
						{i.icon ?? i.label}
					</SpellworkToggle>
				))}
			</div>
		</div>
	);
}
