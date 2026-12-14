"use client";
import * as Nav from "@radix-ui/react-navigation-menu";
import "../spellwork-core/generated/spellwork.css";
type Destination = {
	href: string;
	label: string;
	current?: boolean;
	description?: string;
};
export function SpellworkNavigationMenu({
	label,
	items,
}: {
	label: string;
	items: readonly (
		| Destination
		| { id: string; label: string; links: readonly Destination[] }
	)[];
}) {
	return (
		<div className="spellwork-ui">
			<Nav.Root className="sw-navigation" aria-label={label}>
				<Nav.List className="sw-inline">
					{items.map((item) =>
						"links" in item ? (
							<Nav.Item key={item.id}>
								<Nav.Trigger className="sw-tab">{item.label}</Nav.Trigger>
								<Nav.Content className="sw-surface sw-nav-flyout">
									{item.links.map((link) => (
										<Nav.Link
											className="sw-nav-link"
											key={link.href}
											active={link.current}
											href={link.href}
										>
											{link.label}
											{link.description && <small>{link.description}</small>}
										</Nav.Link>
									))}
								</Nav.Content>
							</Nav.Item>
						) : (
							<Nav.Item key={item.href}>
								<Nav.Link
									className="sw-tab"
									active={item.current}
									href={item.href}
								>
									{item.label}
								</Nav.Link>
							</Nav.Item>
						),
					)}
				</Nav.List>
			</Nav.Root>
		</div>
	);
}
