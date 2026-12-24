import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkFamiliar } from "@/registry/default/spellwork-familiar/spellwork-familiar";
import SpellworkShell from "./(site)/shell";
import s from "./(site)/spellwork.module.css";

export default function NotFound() {
	return (
		<SpellworkShell>
			<main className={s.lost} id="spellwork-content" tabIndex={-1}>
				<SpellworkFamiliar kind="owl" size={210} state="blocked" label="" />
				<h1>This room isn’t on the map.</h1>
				<p>The owl flew to the address and found nothing there. Check it, or start again from the library.</p>
				<SpellworkButton href="/docs">Browse the library</SpellworkButton>
			</main>
		</SpellworkShell>
	);
}
