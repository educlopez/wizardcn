import Link from "next/link";
import type { ReactNode } from "react";
import { CatalogSearch } from "./docs/catalog-search";
import { catalog } from "./docs/catalog";
import { SpellworkChapterLink } from "./chapter-link";
import { SiteMenu } from "./site-menu";
import { SoundSwitch } from "./sound/sound-layer";
import { SpellworkVeilProvider } from "@/registry/default/spellwork-veil/spellwork-veil";
import "@/registry/default/spellwork-foundations/spellwork-foundations.css";
import s from "./spellwork.module.css";

const nav = [
	["Home", "/"],
	["Docs", "/spellwork/docs/system"],
	["Components", "/spellwork/docs"],
	["Blocks", "/spellwork/blocks"],
	["Charts", "/spellwork/charts"],
	["Skills", "/spellwork/skills"],
] as const;

const repository = "https://github.com/educlopez/wizardcn";

export default function SpellworkShell({ children }: { children: ReactNode }) {
	return (
		<SpellworkVeilProvider>
			<div className={`${s.shell} sw-doc-surface sw-foundation`}>
				<a className={s.skip} href="#spellwork-content">
					Skip to content
				</a>
				<header className={s.header} data-site-header="">
					<div className={s.bar}>
						<Link
							href="/"
							className={s.brand}
							data-brand=""
							aria-label="Wizardcn home"
						>
							<img src="/spellwork/art/wizardcn-emblem.webp" width="1201" height="701" alt="" />
						</Link>
						<nav aria-label="Primary">
							{nav.map(([title, href]) =>
								title === "Home" ? (
									<SpellworkChapterLink key={href} href={href}>
										<span>{title}</span>
									</SpellworkChapterLink>
								) : (
									<Link key={href} href={href}>
										<span>{title}</span>
									</Link>
								),
							)}
						</nav>
						<div className={s.tools}>
							<a className={s.github} href={repository} aria-label="Wizardcn on GitHub" title="GitHub">
								<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
									<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z" />
								</svg>
							</a>
							<SoundSwitch />
							<CatalogSearch
								entries={[
									...catalog.map(({ href, title, description, group }) => ({
										href,
										title,
										detail: description,
										group,
									})),
									{
										href: "/spellwork/docs/system",
										title: "Foundations",
										detail:
											"Shared scrollbars, edge fades, typography and sizing.",
										group: "System",
										keywords: "tokens motion font fluid",
									},
									{
										href: "/spellwork/blocks",
										title: "Blocks",
										detail:
											"Dashboard, grouped navigation, login and signup patterns.",
										group: "Patterns",
										keywords: "data SaaS reports forms",
									},
									{
										href: "/spellwork/charts/area",
										title: "Charts",
										detail:
											"Area, bar, line, pie, radar, radial charts and tooltip recipes.",
										group: "Data",
									},
									{
										href: "/spellwork/skills",
										title: "Skills",
										detail:
											"Agent guidance for composing and illustrating Spellwork.",
										group: "System",
									},
									{
										href: "/spellwork/docs/coverage",
										title: "Catalog coverage",
										detail: "Compare Spellwork with the shadcn/ui catalog.",
										group: "System",
									},
									{
										href: "/r/registry.json",
										title: "Registry index",
										detail: "Machine-readable installation manifest.",
										group: "System",
									},
								]}
							/>
							<SiteMenu links={[...nav, ["GitHub", repository]]} />
						</div>
					</div>
				</header>
				{children}
			</div>
		</SpellworkVeilProvider>
	);
}
