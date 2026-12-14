import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkItem({
	title,
	description,
	media,
	action,
}: {
	title: string;
	description?: string;
	media?: ReactNode;
	action?: ReactNode;
}) {
	return (
		<div className="spellwork-ui">
			<div className="sw-surface sw-item">
				{media}
				<div>
					<strong>{title}</strong>
					{description && <p className="sw-muted">{description}</p>}
				</div>
				{action && <div>{action}</div>}
			</div>
		</div>
	);
}
