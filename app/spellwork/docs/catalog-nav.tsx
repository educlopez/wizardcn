"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { SpellworkFluidHover } from "@/registry/default/spellwork-foundations/spellwork-fluid-hover";
import { useSpellworkScroll } from "@/registry/default/spellwork-foundations/spellwork-scroll";
import { SpellworkPopover } from "@/registry/default/spellwork-popover/spellwork-popover";
import { catalog, groups } from "./catalog";
import s from "./docs.module.css";

export function CatalogNav() {
	const path = usePathname();
	const [indexPath, setIndexPath] = useState<string | null>(null);
	const open = indexPath === path;
	const setOpen = (value: boolean) => setIndexPath(value ? path : null);
	const desktop = useRef<HTMLDivElement>(null);
	const mobile = useRef<HTMLDivElement>(null);
	useSpellworkScroll(desktop);
	useSpellworkScroll(mobile, "y", open);
	function links() {
		return (
			<SpellworkFluidHover>
				<nav aria-label="Spellwork components">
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
					label="Index"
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
			</div>
		</aside>
	);
}
