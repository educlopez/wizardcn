import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkAlert({
	title,
	tone = "info",
	announcement,
	children,
}: {
	title: string;
	tone?: "info" | "success" | "warning" | "danger";
	announcement?: "polite" | "assertive";
	children?: ReactNode;
}) {
	return (
		<div className="spellwork-ui">
			<div
				className="sw-surface sw-alert"
				data-tone={tone}
				role={
					announcement === "assertive"
						? "alert"
						: announcement === "polite"
							? "status"
							: undefined
				}
			>
				<strong className="sw-title">
					<svg
						key={tone}
						className="sw-alert-mark"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						aria-hidden="true"
					>
						{tone === "success" ? (
							<path d="M5 12l5 5L20 6" />
						) : tone === "warning" ? (
							<path d="m12 3 10 17H2Zm0 6v5m0 2v1" />
						) : tone === "danger" ? (
							<path d="M6 6l12 12M18 6 6 18" />
						) : (
							<path d="M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z" />
						)}
					</svg>
					{title}
				</strong>
				{children && <div>{children}</div>}
			</div>
		</div>
	);
}
