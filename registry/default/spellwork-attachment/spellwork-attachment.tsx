import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkAttachment({
	name,
	detail,
	href,
	image,
	action,
}: {
	name: string;
	detail?: string;
	href?: string;
	image?: string;
	action?: ReactNode;
}) {
	return (
		<div className="spellwork-ui">
			<div className="sw-surface sw-item">
				{image ? (
					<img className="sw-item-art" src={image} alt="" />
				) : (
					<svg
						aria-hidden="true"
						width="25"
						height="25"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#f4c593"
					>
						<path d="M5 2h10l4 4v16H5Zm10 0v5h4M8 11h8m-8 4h8" />
					</svg>
				)}
				<div>
					{href ? <a href={href}>{name}</a> : <strong>{name}</strong>}
					{detail && <p className="sw-muted">{detail}</p>}
				</div>
				{action}
			</div>
		</div>
	);
}
