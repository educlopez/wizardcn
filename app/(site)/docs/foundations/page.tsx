import { SpellworkAccordion } from "@/registry/default/spellwork-accordion/spellwork-accordion";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkCard } from "@/registry/default/spellwork-card/spellwork-card";
import { SpellworkCheckbox } from "@/registry/default/spellwork-checkbox/spellwork-checkbox";
import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkFluidHover } from "@/registry/default/spellwork-foundations/spellwork-fluid-hover";
import { SpellworkInput } from "@/registry/default/spellwork-input/spellwork-input";
import { SpellworkScrollArea } from "@/registry/default/spellwork-scroll-area/spellwork-scroll-area";
import { SpellworkSlider } from "@/registry/default/spellwork-slider/spellwork-slider";
import { SpellworkTabs } from "@/registry/default/spellwork-tabs/spellwork-tabs";
import { addCommand } from "../../../install";
import { page } from "../../../seo";
import { siteOrigin } from "../../../site";
import { Swatches } from "./swatches";
import s from "./system.module.css";

export const metadata = page({
	path: "/docs/foundations",
	title: "Foundations: materials, color and type",
	description: "The Wizardcn design system on one page: six materials lit by the same room, five colors, five text sizes and three control sizes.",
});

/** What a control is made of says what it is for. */
const materials = [
	["Well", "You write here", <SpellworkInput key="well" name="well" label="Name" defaultValue="Alma Vesper" />],
	["Plate", "You press it", <SpellworkButton key="plate">Send the owl</SpellworkButton>],
	["Wax", "You decided it", <SpellworkCheckbox key="wax" defaultChecked>Seal it</SpellworkCheckbox>],
	["Glass", "It is an amount", <SpellworkSlider key="glass" label="Potion" defaultValue={64} />],
	["Panel", "It holds things", <SpellworkCard key="panel" title="North tower" description="Four rooms, one lantern." />],
	["Parchment", "You read it", <SpellworkTabs key="parchment" label="Parchment sample" variant="folio" tabs={[{ value: "one", label: "Letter", content: <p>Bring a warm cloak.</p> }, { value: "two", label: "Map", content: <p>Left at the owl loft.</p> }]} />],
] as const;

const type = [["display", "Display", "Letters after dark"], ["title", "Title", "Expedition archive"], ["lead", "Lead", "A lantern in every window."], ["body", "Body", "The west stair is closed until the moon is full."], ["caption", "Caption", "Volume II, plate 03"]] as const;
const sizes = [["sm", 32, "Toolbars"], ["md", 40, "Default"], ["lg", 48, "The main action"]] as const;
const spaces = [["1", 4], ["2", 8], ["3", 12], ["4", 16], ["6", 24], ["8", 32]] as const;

export default function FoundationsPage() {
	return (
		<div className={s.page} data-wide="">
			<header>
				<h1>Foundations</h1>
				<p className={s.lead}>Six materials, lit by one room.</p>
			</header>

			<section aria-labelledby="materials">
				<h2 id="materials">Materials</h2>
				<ul className={s.room}>
					{materials.map(([name, meaning, sample]) => (
						<li key={name}>
							<div className={s.sample}>{sample}</div>
							<h3>{name}</h3>
							<p>{meaning}</p>
						</li>
					))}
				</ul>
			</section>

			<section aria-labelledby="color">
				<h2 id="color">Color</h2>
				<Swatches />
			</section>

			<section aria-labelledby="type">
				<h2 id="type">Type</h2>
				<dl className={s.type}>
					{type.map(([role, name, text]) => (
						<div key={role}>
							<dt>{name}</dt>
							<dd className="sw-text" data-type={role === "body" ? undefined : role}>{text}</dd>
						</div>
					))}
				</dl>
			</section>

			<section aria-labelledby="size">
				<h2 id="size">Size and space</h2>
				<div className={s.measures}>
					<ul className={s.sizes}>
						{sizes.map(([size, px, use]) => (
							<li key={size}>
								<div className={s.gauge} style={{ height: px }}><span>{px}</span></div>
								<div className={`${s.plate} sw-size`} data-size={size}>{use}</div>
							</li>
						))}
					</ul>
					<ul className={s.spaces} aria-label="Spacing steps">
						{spaces.map(([step, px]) => (
							<li key={step}><i style={{ width: px, height: px }} /><span>{px}</span></li>
						))}
					</ul>
				</div>
			</section>

			<section aria-labelledby="touch">
				<h2 id="touch">Touch</h2>
				<div className={s.touch}>
					<figure>
						<SpellworkFluidHover className={s.links}>
							{[["Blocks", "/blocks"], ["Tabs", "/docs/tabs"], ["Data Table", "/docs/data-table"], ["Charts", "/charts/area"]].map(([label, href]) => (
								<a key={href} data-sw-hover-item href={href}>{label}</a>
							))}
						</SpellworkFluidHover>
						<figcaption>One light follows the pointer</figcaption>
					</figure>
					<figure>
						<SpellworkScrollArea label="Sample archive index" height="9.5rem">
							<ol>
								{["Brass keys", "Copper stair", "Field survey", "Glass atlas", "Night dispatches", "Observatory index", "Survey receipts", "West gallery"].map((name) => <li key={name}>{name}</li>)}
							</ol>
						</SpellworkScrollArea>
						<figcaption>Edges fade while there is more</figcaption>
					</figure>
				</div>
			</section>

			<section aria-labelledby="use">
				<h2 id="use">Use it</h2>
				<SpellworkCodeBlock layout="command" label="install foundations" code={addCommand("spellwork-foundations", siteOrigin)} />
				<SpellworkAccordion
					items={[
						{ id: "setup", label: "Set it up", content: <SpellworkCodeBlock label="setup" code={'import "@/components/wizardcn/spellwork-foundations/spellwork-foundations.css";\n\n<main className="sw-foundation">…</main>'} /> },
						{ id: "text", label: "Text and sizes", content: <SpellworkCodeBlock label="text and sizes" code={'<h2 className="sw-text" data-type="display">Expedition archive</h2>\n<button className="sw-size" data-size="md">Save draft</button>'} /> },
						{ id: "touch-code", label: "Hover and scroll", content: <SpellworkCodeBlock label="hover and scroll" code={'<SpellworkFluidHover>\n  <a data-sw-hover-item href="/reports">Reports</a>\n  <a data-sw-hover-item href="/settings">Settings</a>\n</SpellworkFluidHover>\n\n<SpellworkScrollArea label="Activity" height="12rem">{activity}</SpellworkScrollArea>'} /> },
					]}
				/>
			</section>
		</div>
	);
}
