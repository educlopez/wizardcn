"use client";

import { useState } from "react";
import Link from "next/link";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkFamiliar } from "@/registry/default/spellwork-familiar/spellwork-familiar";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { PotionBench } from "../signature/previews";
import s from "./home.module.css";

export function Cabinet() {
	const [working, setWorking] = useState(false);
	const [casts, setCasts] = useState(0);
	return (
		<section className={s.cabinet} id="cabinet" aria-labelledby="cabinet-heading" data-folio-surface="ink">
			<header className={s.heading}>
				<h2 id="cabinet-heading">Touch everything.</h2>
				<p>Pour the potion, give the owl a job, press the brass.</p>
			</header>
			<div className={s.bench}>
				<div className={s.potions}>
					<PotionBench />
					<h3><Link href="/spellwork/docs/potion-meter">Potion Meter</Link></h3>
				</div>
				<div className={s.familiar}>
					<SpellworkFamiliar kind="owl" size={150} material="fluffy" state={working ? "working" : "idle"} />
					<SpellworkSwitch checked={working} onChange={(e) => setWorking(e.currentTarget.checked)}>Working</SpellworkSwitch>
					<h3><Link href="/spellwork/docs/familiar">Familiars</Link></h3>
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
