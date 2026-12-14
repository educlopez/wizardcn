"use client";
import * as Card from "@radix-ui/react-hover-card";
import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkHoverCard({
	href,
	label,
	children,
}: {
	href: string;
	label: string;
	children: ReactNode;
}) {
	return (
		<div className="spellwork-ui">
			<Card.Root openDelay={240} closeDelay={100}>
				<Card.Trigger asChild>
					<a className="sw-link" href={href}>
						{label}
					</a>
				</Card.Trigger>
				<Card.Portal>
					<div className="spellwork-ui">
						<Card.Content
							className="sw-surface sw-float sw-hover-card"
							sideOffset={8}
						>
							{children}
						</Card.Content>
					</div>
				</Card.Portal>
			</Card.Root>
		</div>
	);
}
