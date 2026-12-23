import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { catalog, groups } from "../docs/catalog";
import { InstallCommand } from "./install-command";
import s from "./home.module.css";

const everyday = groups.filter((group) => group !== "Signature" && group !== "Effects");
const count = catalog.filter(({ group }) => group !== "Signature" && group !== "Effects").length;

export function Everyday({ origin }: { origin: string }) {
	return (
		<section className={s.everyday} id="everyday" aria-labelledby="everyday-heading" data-folio-surface="paper">
			<header className={s.heading}>
				<h2 id="everyday-heading">And {count} for the working day.</h2>
				<p>Same brass, same ink. Take one, or take the lot.</p>
			</header>
			<dl className={s.index}>
				{everyday.map((group) => (
					<div key={group}>
						<dt>{group}</dt>
						<dd>
							{catalog.filter((entry) => entry.group === group).map(({ slug, href, title }) => (
								<Link key={slug} href={href} prefetch={false}>{title}</Link>
							))}
						</dd>
					</div>
				))}
			</dl>
			<div className={s.finish}>
				<InstallCommand origin={origin} item="spellwork-dashboard-block" />
				<SpellworkButton href="/spellwork/docs">Browse the library</SpellworkButton>
				<p>Free to use. No account needed.</p>
			</div>
		</section>
	);
}
