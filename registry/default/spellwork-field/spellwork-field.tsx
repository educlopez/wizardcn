"use client";
import { useId, type ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkField({
	label,
	description,
	error,
	children,
}: {
	label: string;
	description?: string;
	error?: string;
	children: (binding: {
		id: string;
		"aria-describedby": string | undefined;
		"aria-invalid": true | undefined;
	}) => ReactNode;
}) {
	const id = useId(),
		detail = description ? id + "-hint" : undefined,
		issue = error ? id + "-error" : undefined;
	return (
		<div className="spellwork-ui">
			<div className="field">
				<label htmlFor={id}>{label}</label>
				<div className="sw-field-control">
					{children({
						id,
						"aria-describedby":
							[detail, issue].filter(Boolean).join(" ") || undefined,
						"aria-invalid": error ? true : undefined,
					})}
				</div>
				{description && <small id={detail}>{description}</small>}
				{error && (
					<small id={issue} className="sw-field-error">
						{error}
					</small>
				)}
			</div>
		</div>
	);
}
