import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkTypography({
	as: Tag = "p",
	children,
	variant = "body",
}: {
	as?: "h1" | "h2" | "h3" | "p" | "blockquote" | "small" | "code";
	children: ReactNode;
	variant?:
		| "display"
		| "title"
		| "body"
		| "lead"
		| "quote"
		| "caption"
		| "code";
}) {
	return (
		<div className="spellwork-ui">
			<Tag className="sw-type" data-variant={variant}>
				{children}
			</Tag>
		</div>
	);
}
