import Link from "next/link";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { siteOrigin } from "../site";
import { SpellworkMark } from "./mark";
import { SpellworkBeam } from "@/registry/default/spellwork-beam/spellwork-beam";
import { SpellworkChapterLink } from "./chapter-link";
import { HouseRail } from "./familiars/house-rail";
import s from "./spellwork.module.css";

export const metadata = { title: "Spellwork — The enchanted UI registry" };
export default function SpellworkHome() {
	return (
		<main className={s.wideMain} id="spellwork-content" tabIndex={-1}>
			<section className={s.hero} aria-labelledby="spellwork-heading">
				<div>
					<p className={s.kicker}>The enchanted UI registry</p>
					<h1 id="spellwork-heading">
						Make ordinary interfaces feel enchanted.
					</h1>
					<p className={s.lead}>
						Installable React components, practical app blocks and optional
						effects inspired by ink, brass and spellcraft. Built to work even
						when the magic is off.
					</p>
					<div className={s.links}>
						<Link href="/spellwork/docs/button">Explore components</Link>
						<Link href="/spellwork/blocks">Browse blocks</Link>
						<SpellworkChapterLink href="/spellwork/docs/veil">
							Try Veil Transition
						</SpellworkChapterLink>
					</div>
					<SpellworkCodeBlock
						language="bash"
						label="install the button"
						code={`npx shadcn@latest add "${siteOrigin}/r/spellwork-button.json"`}
					/>
				</div>
				<SpellworkBeam
					aria-hidden="true"
					colorVariant="gold"
					size="md"
					strength={0.7}
				>
					<div className={s.artifact}>
						<SpellworkMark className={s.artifactMark} />
					</div>
				</SpellworkBeam>
			</section>
			<section className={s.houseShowcase} aria-labelledby="houses-title">
				<h2 id="houses-title">Meet the house familiars</h2>
				<HouseRail />
			</section>
			<section aria-labelledby="start-here">
				<h2 id="start-here">Start with something useful</h2>
				<div className={s.showcase}>
					{[
						[
							"The enchanted button",
							"A light stroke for primary actions.",
							"/spellwork/docs/button",
						],
						[
							"Report ledger",
							"Search, filter and sort records with real controls.",
							"/spellwork/blocks#spellwork-report-ledger",
						],
						[
							"Foundation utilities",
							"Shared scrollbar, hover and type rules.",
							"/spellwork/docs/system",
						],
						[
							"Empty states",
							"An illustration that responds without getting in the way.",
							"/spellwork/docs/empty",
						],
					].map(([title, detail, href]) => (
						<Link key={href} href={href}>
							<strong>{title}</strong>
							<p>{detail}</p>
						</Link>
					))}
				</div>
			</section>
		</main>
	);
}
