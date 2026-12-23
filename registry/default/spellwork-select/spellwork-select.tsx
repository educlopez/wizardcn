"use client";
import { useId } from "react";
import { usePicker } from "../spellwork-core/use-picker";

export type SpellworkOption = {
	value: string;
	label: string;
	disabled?: boolean;
};
export function SpellworkSelect({
	label,
	name,
	options,
	defaultValue,
	disabled = false,
	onValueChange,
}: {
	label: string;
	name: string;
	options: readonly SpellworkOption[];
	defaultValue?: string;
	disabled?: boolean;
	onValueChange?: (value: string) => void;
}) {
	const id = useId();
	const ref = usePicker("select", JSON.stringify([options, disabled]));
	return (
		<div className="spellwork-ui">
			<div className="field picker-field" ref={ref}>
				<label htmlFor={id} id={id + "-label"}>
					{label}
				</label>
				<div className="ink-control picker-native">
					<select
						id={id}
						name={name}
						defaultValue={defaultValue}
						disabled={disabled}
						onChange={(event) => onValueChange?.(event.currentTarget.value)}
					>
						{options.map((o) => (
							<option key={o.value} value={o.value} disabled={o.disabled}>
								{o.label}
							</option>
						))}
					</select>
				</div>
			</div>
		</div>
	);
}
