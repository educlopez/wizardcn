"use client";
import { useId, useState } from "react";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkSidebar({
	label,
	groups,
}: {
	label: string;
	groups: readonly {
		label: string;
		links: readonly { label: string; href: string; current?: boolean }[];
	}[];
}) {
	const id = useId(),
		[open, setOpen] = useState(true);
	const cast = useSpark();
	return (
		<aside className="spellwork-ui">
			<div className="sw-surface sw-sidebar">
				<button
					type="button"
					className="sw-tab"
					aria-expanded={open}
					aria-controls={id}
					onClick={(event) => {
						cast.current?.(event.currentTarget, "leaf", {
							tone: "rails",
							reverse: open,
						});
						setOpen(!open);
					}}
				>
					{label}
				</button>
				<nav id={id} aria-label={label} hidden={!open}>
					{groups.map((group) => (
						<div key={group.label}>
							<p className="sw-muted">{group.label}</p>
							<ul>
								{group.links.map((link) => (
									<li key={link.href}>
										<a
											href={link.href}
											aria-current={link.current ? "page" : undefined}
										>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</nav>
			</div>
		</aside>
	);
}
