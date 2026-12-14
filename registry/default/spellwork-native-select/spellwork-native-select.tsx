"use client";
import type { ComponentProps } from "react";
import { useSpark } from "../spellwork-core/runtime";
import {
	InkField,
	type InkFieldProps,
	describe,
} from "../spellwork-core/field";
export function SpellworkNativeSelect({
	label,
	hint,
	error,
	id,
	"aria-describedby": detail,
	onChange,
	...props
}: ComponentProps<"select"> & InkFieldProps) {
	const cast = useSpark();
	return (
		<InkField label={label} id={id} hint={hint} error={error} edge>
			{(field) => (
				<>
					<select
						{...field}
						{...props}
						className={["sw-native-select", props.className]
							.filter(Boolean)
							.join(" ")}
						onChange={(event) => {
							cast.current?.(event.currentTarget.parentElement, "trace", {
								tone: "ink",
							});
							onChange?.(event);
						}}
						aria-describedby={describe(field["aria-describedby"], detail)}
					/>
					<svg
						className="sw-native-chevron"
						aria-hidden="true"
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
					>
						<path
							d="m4 6 4 4 4-4"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</>
			)}
		</InkField>
	);
}
