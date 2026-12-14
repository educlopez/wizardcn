import Link from "next/link";
import { catalog } from "../docs/catalog";
import { LegacyEffectLink } from "./legacy-link";
import s from "../spellwork.module.css";

export const metadata = { title: "Effect components · Spellwork" };

export default function EffectsPage() {
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<LegacyEffectLink />
			<p className={s.kicker}>Spellwork / Components</p>
			<h1>Effect components</h1>
			<p className={s.lead}>
				Open a component to try its preview, read its source and copy its
				installation command.
			</p>
			<nav className={s.links} aria-label="Effect components">
				{catalog
					.filter(({ group }) => group === "Effects")
					.map(({ href, title }) => (
						<Link href={href} key={href}>
							{title}
						</Link>
					))}
			</nav>
		</main>
	);
}
