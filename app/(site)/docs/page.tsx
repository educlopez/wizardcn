import Link from "next/link";
import { catalog, groups } from "./catalog";
import { page } from "../../seo";
import s from "./library.module.css";

export const metadata = page({
	path: "/docs",
	title: `${catalog.length} React components for shadcn/ui`,
	description: `Browse all ${catalog.length} Wizardcn components, with a live preview of each: letters, maps, potions, forms, menus, tables and charts. Free, and installed one at a time.`,
});

const notes: Record<(typeof groups)[number], string> = {
	Signature: "The pieces that only exist here.",
	Actions: "Brass and enamel, for things you press.",
	Forms: "Wells to write in, and wax for what you decide.",
	Navigation: "Ways around a page or an app.",
	Overlays: "Panels that open over the work.",
	Data: "Tables, charts and lists to read.",
	Feedback: "What is happening, and how it went.",
	Surfaces: "Things that hold other things.",
	Effects: "Light, voices and company.",
};

export default function Library() {
	return (
		<div className={s.library} data-wide="">
			<header className={s.header}>
				<h1>Components</h1>
				<p>{catalog.length} pieces for React. Take the ones you need: each installs on its own with the shadcn CLI.</p>
				<nav aria-label="Groups">
					{groups.map((group) => <a key={group} href={`#${group.toLowerCase()}`}>{group}</a>)}
				</nav>
			</header>
			{groups.map((group) => (
				<section key={group} id={group.toLowerCase()} aria-labelledby={`${group}-title`} className={s.group}>
					<div className={s.heading}>
						<h2 id={`${group}-title`}>{group}</h2>
						<p>{notes[group]}</p>
					</div>
					<ul data-large={group === "Signature" || undefined}>
						{catalog.filter((entry) => entry.group === group).map((entry) => (
							<li key={entry.slug}>
								<Link href={entry.href} prefetch={false}>
									<img src={`/spellwork/specimens/${entry.slug}.webp`} width="640" height="440" alt="" loading={group === "Signature" ? "eager" : "lazy"} />
									<h3>{entry.title}</h3>
									<p>{entry.description}</p>
								</Link>
							</li>
						))}
					</ul>
				</section>
			))}
		</div>
	);
}
