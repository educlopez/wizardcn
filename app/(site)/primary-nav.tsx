"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const sections = [
	["Components", "/docs"],
	["Blocks", "/blocks"],
	["Charts", "/charts/area"],
	["Foundations", "/docs/foundations"],
	["Skills", "/skills"],
] as const;

/** The section a page belongs to: every component is under Components, and Foundations stands apart. */
export function sectionOf(path: string) {
	if (path.startsWith("/docs/foundations")) return "/docs/foundations";
	return sections.find(([, href]) => path.startsWith(`/${href.split("/")[1]}`))?.[1];
}

export function PrimaryNav() {
	const path = usePathname(), current = sectionOf(path);
	return (
		<nav aria-label="Primary">
			{sections.map(([title, href]) => (
				<Link key={href} href={href} aria-current={path === href ? "page" : current === href ? "true" : undefined}>
					<span>{title}</span>
				</Link>
			))}
		</nav>
	);
}
