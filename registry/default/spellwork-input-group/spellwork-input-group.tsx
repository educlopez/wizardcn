"use client";
import type { ComponentProps, ReactNode } from "react";
import {
	InkField,
	type InkFieldProps,
	describe,
} from "../spellwork-core/field";
export function SpellworkInputGroup({
	label,
	hint,
	error,
	id,
	prefix,
	suffix,
	"aria-describedby": detail,
	...props
}: ComponentProps<"input"> &
	InkFieldProps & { prefix?: ReactNode; suffix?: ReactNode }) {
	return (
		<InkField id={id} label={label} hint={hint} error={error} edge>
			{(binding) => (
				<span className="sw-input-group">
					{prefix != null && (
						<span className="sw-input-addon" data-side="start">
							{prefix}
						</span>
					)}
					<input
						{...binding}
						{...props}
						aria-describedby={describe(binding["aria-describedby"], detail)}
					/>
					{suffix != null && (
						<span className="sw-input-addon" data-side="end">
							{suffix}
						</span>
					)}
				</span>
			)}
		</InkField>
	);
}
