"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { catalog, groups } from "../docs/catalog";
import { InstallCommand } from "./install-command";
import { InkEdges } from "../ink-edge";
import { Heading, useInk } from "./heading";
import s from "./home.module.css";

const everyday = groups.filter((group) => group !== "Signature" && group !== "Effects");
const count = catalog.filter(({ group }) => group !== "Signature" && group !== "Effects").length;

export function Everyday({ origin }: { origin: string }) {
	const index = useRef<HTMLDListElement>(null);
	useInk(index, 0.9, 0.42);
	return (
		<section className={s.everyday} id="everyday" aria-labelledby="everyday-heading" data-folio-surface="paper">
			<InkEdges seed={17} />
			<Heading id="everyday-heading" title={`And ${count} for the working day.`} note="Same brass, same ink. Take one, or take the lot." />
			<dl className={s.index} ref={index} style={{ "--count": everyday.length + 1 } as CSSProperties}>
				{everyday.map((group, i) => (
					<div key={group} className={s.blot} style={{ "--i": i } as CSSProperties}>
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
