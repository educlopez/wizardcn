"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import {
	InkField,
	describe,
	type InkFieldProps,
} from "../spellwork-core/field";

export function SpellworkFileInput({
	label,
	hint,
	error,
	id,
	onChange,
	"aria-describedby": details,
	...props
}: Omit<ComponentProps<"input">, "type" | "value" | "defaultValue" | "ref"> &
	InkFieldProps) {
	const ref = useRef<HTMLInputElement>(null);
	const [filename, setFilename] = useState("");
	useEffect(() => {
		const form = ref.current?.form;
		const reset = () =>
			requestAnimationFrame(() =>
				setFilename(ref.current?.files?.[0]?.name ?? ""),
			);
		form?.addEventListener("reset", reset);
		return () => form?.removeEventListener("reset", reset);
	}, []);
	return (
		<InkField {...{ id, label, hint, error }} edge>
			{(field) => (
				<span className="ink-control" data-file-picker data-enhanced="">
					<input
						{...field}
						{...props}
						ref={ref}
						type="file"
						aria-describedby={describe(field["aria-describedby"], details)}
						onChange={(event) => {
							const files = event.currentTarget.files;
							setFilename(
								files && files.length > 1
									? `${files.length} files selected`
									: (files?.[0]?.name ?? ""),
							);
							onChange?.(event);
						}}
					/>
					<span
						className="file-face"
						data-attached={!!filename}
						aria-hidden="true"
					>
						<span>Choose file</span>
						<span className="file-name">{filename || "No file selected"}</span>
					</span>
				</span>
			)}
		</InkField>
	);
}
