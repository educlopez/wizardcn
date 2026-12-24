"use client";

import { useEffect, useState } from "react";
import s from "./system.module.css";

const colors = [["ink", "Ink"], ["surface", "Surface"], ["paper", "Paper"], ["brass", "Brass"], ["focus", "Focus"]] as const;

/** Five pours of color. Press one to copy its variable. */
export function Swatches() {
	const [copied, setCopied] = useState<string | null>(null);
	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(null), 1500);
		return () => clearTimeout(timer);
	}, [copied]);
	return (
		<>
			<ul className={s.colors}>
				{colors.map(([role, name]) => (
					<li key={role}>
						<button
							type="button"
							data-color={role}
							aria-label={`Copy ${name}, --sw-${role}`}
							onClick={() => navigator.clipboard.writeText(`var(--sw-${role})`).then(() => setCopied(role), () => setCopied(null))}
						>
							<strong>{name}</strong>
							<code>{copied === role ? "Copied" : `--sw-${role}`}</code>
						</button>
					</li>
				))}
			</ul>
			<p className={s.said} role="status">{copied ? `Copied var(--sw-${copied})` : ""}</p>
		</>
	);
}
