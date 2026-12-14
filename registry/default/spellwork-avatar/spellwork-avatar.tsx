"use client";
import { useState } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkAvatar({
	name,
	src,
	initials,
	size,
}: {
	name: string;
	src?: string;
	initials?: string;
	size?: number | string;
}) {
	const [unavailable, setUnavailable] = useState<string>();
	const letters =
		initials ??
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((s) => s[0])
			.join("")
			.toUpperCase();
	return (
		<span className="spellwork-ui">
			<span
				className="sw-avatar"
				role="img"
				aria-label={name}
				style={size ? { width: size, height: size } : undefined}
			>
				<span aria-hidden="true">{letters}</span>
				{src && unavailable !== src && (
					<img src={src} alt="" onError={() => setUnavailable(src)} />
				)}
			</span>
		</span>
	);
}
