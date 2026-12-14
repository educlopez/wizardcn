import type { ReactNode } from "react";
import { CatalogNav } from "./catalog-nav";
import s from "./docs.module.css";

export default function SpellworkDocsLayout({
	children,
}: {
	children: ReactNode;
}) {
	return (
		<div className={s.layout}>
			<CatalogNav />
			<main className={s.main} id="spellwork-content" tabIndex={-1}>
				{children}
			</main>
		</div>
	);
}
