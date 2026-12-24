"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sectionOf, sections } from "./primary-nav";
import s from "./site-menu.module.css";

/** Small screens: the menu folds into one button, so the header keeps to a single row. */
export function SiteMenu({ repository }: { repository: string }) {
	const sheet = useRef<HTMLDivElement>(null);
	const path = usePathname(), current = sectionOf(path);
	const close = () => sheet.current?.hidePopover?.();
	return (
		<>
			<button type="button" className={s.toggle} popoverTarget="site-menu" aria-label="Menu">
				<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
					<path d="M4 7h16M4 12h16M4 17h16" />
				</svg>
			</button>
			<div className={s.sheet} id="site-menu" popover="auto" ref={sheet}>
				<nav aria-label="Menu">
					{[["Home", "/"], ...sections, ["GitHub", repository]].map(([title, href]) => (
						<Link key={href} href={href} aria-current={path === href ? "page" : current === href ? "true" : undefined} onClick={close}>{title}</Link>
					))}
				</nav>
			</div>
		</>
	);
}
