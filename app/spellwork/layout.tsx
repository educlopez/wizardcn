import Link from "next/link";
import type { ReactNode } from "react";
import { CatalogSearch } from "./docs/catalog-search";
import { catalog } from "./docs/catalog";
import { SpellworkChapterLink } from "./chapter-link";
import { SpellworkVeilProvider } from "@/registry/default/spellwork-veil/spellwork-veil";
import "@/registry/default/spellwork-foundations/spellwork-foundations.css";
import s from "./spellwork.module.css";

const nav = [
	["Home", "/spellwork"],
	["Docs", "/spellwork/docs/system"],
	["Components", "/spellwork/docs"],
	["Blocks", "/spellwork/blocks"],
	["Charts", "/spellwork/charts"],
	["Skills", "/spellwork/skills"],
];

function NavLabel({ title }: { title: string }) {
	return (
		<>
			<span>{title}</span>
			<span className={s.navPaper} aria-hidden="true">{title}</span>
		</>
	);
}

export default function SpellworkLayout({ children }: { children: ReactNode }) {
	return (
		<SpellworkVeilProvider>
			<div className={`${s.shell} sw-doc-surface sw-foundation`}>
				<a className={s.skip} href="#spellwork-content">
					Skip to content
				</a>
				<header className={s.header} data-folio-nav="">
					<div className={s.bar} data-folio-nav-bar="">
						<Link
							href="/spellwork"
							className={s.brand}
							aria-label="Wizardcn home"
						>
							<img src="/spellwork/art/wizardcn-emblem.svg" width="2402" height="1402" alt="" />
							<img className={s.brandPaper} src="/spellwork/art/wizardcn-emblem-paper.svg" width="2402" height="1402" alt="" />
						</Link>
						<nav aria-label="Primary">
							{nav.map(([title, href]) =>
								title === "Home" ? (
									<SpellworkChapterLink key={href} href={href}>
										<NavLabel title={title} />
									</SpellworkChapterLink>
								) : (
									<Link key={href} href={href}>
										<NavLabel title={title} />
									</Link>
								),
							)}
						</nav>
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
					</div>
				</header>
				{children}
			</div>
		</SpellworkVeilProvider>
	);
}
