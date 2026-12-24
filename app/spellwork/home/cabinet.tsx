"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkFamiliar, familiarKinds, type FamiliarKind } from "@/registry/default/spellwork-familiar/spellwork-familiar";
import { PotionBench } from "../signature/previews";
import { InkEdges } from "../ink-edge";
import { play } from "../sound/sound";
import { Heading } from "./heading";
import s from "./home.module.css";

export function Cabinet() {
	const [casts, setCasts] = useState(0);
	const [called, setCalled] = useState<FamiliarKind | null>(null);
	const rest = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const call = (kind: FamiliarKind) => {
		clearTimeout(rest.current);
		play(kind);
		setCalled(null);
		requestAnimationFrame(() => setCalled(kind));
		rest.current = setTimeout(() => setCalled(null), 2600);
	};
	return (
		<section className={s.cabinet} id="cabinet" aria-labelledby="cabinet-heading" data-folio-surface="paper">
			<InkEdges seed={17} />
			<Heading id="cabinet-heading" title="Touch everything." note="Call a familiar, pour the potion, press the brass." />
			<div className={s.bench}>
				<div className={s.familiars}>
					<ul>
						{familiarKinds.map((kind) => (
							<li key={kind}>
								<button type="button" onClick={() => call(kind)} aria-label={`Call the ${kind}`}>
									<SpellworkFamiliar kind={kind} size={150} label="" state={called === kind ? "done" : "idle"} />
								</button>
							</li>
						))}
					</ul>
					<h3><Link href="/spellwork/docs/familiar">Familiars</Link></h3>
				</div>
				<div className={s.potions}>
					<PotionBench pour />
					<h3><Link href="/spellwork/docs/potion-meter">Potion Meter</Link></h3>
				</div>
				<div className={s.charm}>
					<SpellworkButton onClick={() => setCasts(casts + 1)}>Cast a charm</SpellworkButton>
					<p role="status">{casts ? `${casts} cast` : "Not cast yet"}</p>
					<h3><Link href="/spellwork/docs/button">Charm Button</Link></h3>
				</div>
			</div>
		</section>
	);
}
