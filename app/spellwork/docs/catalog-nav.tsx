"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SpellworkFluidHover } from "@/registry/default/spellwork-foundations/spellwork-fluid-hover";
import { useSpellworkScroll } from "@/registry/default/spellwork-foundations/spellwork-scroll";
import { SpellworkPopover } from "@/registry/default/spellwork-popover/spellwork-popover";
import { catalog, groups } from "./catalog";
import s from "./docs.module.css";

const pages = [
	["All components", "/spellwork/docs"],
	["Foundations", "/spellwork/docs/system"],
	["Compared with shadcn/ui", "/spellwork/docs/coverage"],
] as const;

export function CatalogNav() {
	const path = usePathname();
	const [indexPath, setIndexPath] = useState<string | null>(null);
	const open = indexPath === path;
	const setOpen = (value: boolean) => setIndexPath(value ? path : null);
	const desktop = useRef<HTMLDivElement>(null);
	const mobile = useRef<HTMLDivElement>(null);
	useSpellworkScroll(desktop);
	useSpellworkScroll(mobile, "y", open);
	// The current page is always in sight in the list, without moving the window.
	useEffect(() => {
		const list = desktop.current, here = list?.querySelector<HTMLElement>("[aria-current]");
		if (!list || !here) return;
		const at = here.getBoundingClientRect().top - list.getBoundingClientRect().top;
		if (at < 40 || at > list.clientHeight - 80) list.scrollTop += at - list.clientHeight / 3;
	}, [path]);
	const here = catalog.find((entry) => entry.href === path)?.title ?? pages.find(([, href]) => href === path)?.[0];
	function links() {
		return (
			<SpellworkFluidHover>
				<nav aria-label="Library">
					<ul className={s.navPages}>
						{pages.map(([title, href]) => (
							<li key={href}>
								<Link href={href} data-sw-hover-item aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
									{title}
								</Link>
							</li>
						))}
					</ul>
					{groups.map((group) => (
						<div key={group} className={s.navGroup}>
							<p>{group}</p>
							<ul>
								{catalog
									.filter((c) => c.group === group)
									.map((c) => (
										<li key={c.slug}>
											<Link
												href={c.href}
												data-sw-hover-item
												prefetch={false}
												aria-current={path === c.href ? "page" : undefined}
												onClick={() => setOpen(false)}
											>
												{c.title}
											</Link>
										</li>
									))}
							</ul>
						</div>
					))}
				</nav>
			</SpellworkFluidHover>
		);
	}
	return (
		<aside className={s.sidebar}>
			<div
				ref={desktop}
				className={`${s.desktopNav} sw-scrollbar sw-scroll-edges`}
				data-sw-axis="y"
			>
				{links()}
			</div>
			<div className={s.mobileNav}>
				<SpellworkPopover
					key={path}
					label="Contents"
					title="Component index"
					open={open}
					onOpenChange={setOpen}
				>
					<div
						ref={mobile}
						className={`${s.indexScroll} sw-scrollbar sw-scroll-edges`}
						data-sw-axis="y"
					>
						{links()}
					</div>
				</SpellworkPopover>
				<span>{here}</span>
			</div>
		</aside>
	);
}
