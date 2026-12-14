import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkCard({
	title,
	description,
	children,
	media,
	footer,
	heading: Heading = "h3",
}: {
	title: string;
	description?: string;
	children?: ReactNode;
	media?: ReactNode;
	footer?: ReactNode;
	heading?: "h2" | "h3" | "h4";
}) {
	return (
		<article className="spellwork-ui">
			<div className="sw-surface sw-card">
				{media && <div className="sw-card-media">{media}</div>}
				<Heading className="sw-title">{title}</Heading>
				{description && <p className="sw-muted">{description}</p>}
				{children}
				{footer && <footer>{footer}</footer>}
			</div>
		</article>
	);
}
