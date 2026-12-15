import { SpellworkCodeBlock } from "@/registry/default/spellwork-code-block/spellwork-code-block";
import { SpellworkFluidHover } from "@/registry/default/spellwork-foundations/spellwork-fluid-hover";
import { SpellworkScrollArea } from "@/registry/default/spellwork-scroll-area/spellwork-scroll-area";
import { siteOrigin } from "../../../site";
import s from "./system.module.css";
export const metadata = { title: "Foundations · Spellwork" };

const references = [
	["Surfaces and color", "surfaces"],
	["Fluid hover", "hover"],
	["Scrollbars", "scrollbars"],
	["Sizes", "sizes"],
	["Typography", "type"],
];

const materials = [
	["Ink", "ink", "Recessed wells, code and quiet backgrounds."],
	["Surface", "surface", "Raised panels and component bodies."],
	["Paper", "paper", "Headlines and primary text on dark surfaces."],
	["Brass", "brass", "Marks, active states and accents. Not body copy."],
	["Focus", "focus", "The keyboard outline. Keep it separate from hover."],
] as const;

export default function SystemPage() {
	const endpoint = siteOrigin + "/r/spellwork-foundations.json";
	return (
		<>
			<p className={s.kicker}>Design system / 01</p>
			<h1>Foundations</h1>
			<p className={`${s.intro} sw-text sw-measure`} data-type="lead">
				Start with paper, ink and a consistent rhythm. Add light and motion only
				where someone can act.
			</p>
			<nav aria-label="Foundations specimens" className={s.index}>
				{references.map(([label, anchor]) => (
					<a key={anchor} className="sw-fluid-hover" href={"#" + anchor}>
						{label}
					</a>
				))}
			</nav>
			<section className={s.section} aria-labelledby="install-foundations">
				<h2 id="install-foundations">Installation</h2>
				<SpellworkCodeBlock
					label="install foundations"
					code={`npx shadcn@latest add "${endpoint}"`}
				/>
				<p>
					Import the stylesheet once, then add <code>sw-foundation</code> to the
					section you want to style. Unrelated pages are not restyled.
				</p>
				<SpellworkCodeBlock
					label="stylesheet import"
					code={
						'import "@/components/wizardcn/spellwork-foundations/spellwork-foundations.css";'
					}
				/>
			</section>
			<section className={s.section} id="surfaces" aria-labelledby="surfaces-title">
				<h2 id="surfaces-title">Surfaces and color</h2>
				<p>Use depth for hierarchy. Reserve brass for actions and state, and keep paper for text you need to read.</p>
				<dl className={s.materials}>
					{materials.map(([label, role, usage]) => (
						<div className={s.plate} key={role} data-material={role}>
							<span className={s.swatch} aria-hidden="true" />
							<dt>{label} <code>--sw-{role}</code></dt>
							<dd>{usage}</dd>
						</div>
					))}
				</dl>
				<p><code>--sw-border</code> separates adjacent surfaces. <code>--sw-muted</code> is for supporting text, not disabled controls. Pair state colors with a label or icon so color is never the only signal.</p>
			</section>
			<section className={s.section} id="hover" aria-labelledby="hover-title">
				<h2 id="hover-title">Fluid hover</h2>
				<p>
					A single brass highlight follows the pointer across related links.
					Keyboard focus stays with the link; reduced motion swaps the glide for
					a snap. Empty space is never clickable.
				</p>
				<SpellworkFluidHover className={s.hoverLinks}>
					<a data-sw-hover-item href="/spellwork/docs/blocks">
						Blocks
					</a>
					<a data-sw-hover-item href="/spellwork/docs/tabs">
						Tabs
					</a>
					<a data-sw-hover-item href="/spellwork/docs/data-table">
						Data Table
					</a>
				</SpellworkFluidHover>
				<a
					className={`${s.plate} ${s.hoverSpecimen} sw-fluid-hover sw-size`}
					data-size="lg"
					href="/spellwork/docs/blocks"
				>
					<strong>Browse the blocks</strong>
					<span>
						Open the pattern index <span aria-hidden="true">→</span>
					</span>
				</a>
				<SpellworkCodeBlock
					label="fluid-hover example"
					code={
						'import { SpellworkFluidHover } from "@/components/wizardcn/spellwork-foundations/spellwork-fluid-hover";\n\n<SpellworkFluidHover>\n  <a data-sw-hover-item href="/reports">Reports</a>\n  <a data-sw-hover-item href="/settings">Settings</a>\n</SpellworkFluidHover>'
					}
				/>
			</section>
			<section
				className={s.section}
				id="scrollbars"
				aria-labelledby="scrollbar-title"
			>
				<h2 id="scrollbar-title">Scrollbars</h2>
				<p>
					Use in nested navigation and reading panes, not as a global override.
					Uses the same thin native scrollbar as the docs sidebar and code
					blocks. Only edges with more content soften. Appearance and visibility
					still respect native overlay scrollbars and forced colors.
				</p>
				<SpellworkScrollArea label="Sample archive index" height="8rem">
					<ol>
						{[
							"Brass keys",
							"Copper stair",
							"Field survey",
							"Glass atlas",
							"Night dispatches",
							"Observatory index",
							"Survey receipts",
							"West gallery",
						].map((name) => (
							<li key={name}>{name}</li>
						))}
					</ol>
				</SpellworkScrollArea>
				<SpellworkCodeBlock
					label="scrollbar example"
					code={
						'<SpellworkScrollArea label="Activity" height="12rem">{activity}</SpellworkScrollArea>'
					}
				/>
			</section>
			<section className={s.section} id="sizes" aria-labelledby="size-title">
				<h2 id="size-title">Sizes and spacing</h2>
				<div className={s.scale}>
					{[
						["sm", "32 px", "Dense toolbar"],
						["md", "40 px", "Default control"],
						["lg", "48 px", "Prominent action"],
					].map(([size, px, label]) => (
						<div key={size}>
							<div
								className={`${s.plate} ${s.sizeSample} sw-size`}
								data-size={size}
							>
								{size}
							</div>
							<span>
								{px} · {label}
							</span>
						</div>
					))}
				</div>
				<p>
					Minimum sizes at the default root font size; compact controls grow to
					at least 44 px on coarse pointers. Use{" "}
					<code>data-density="compact"</code> on a dense region, not across the
					whole site. Spacing grows from <code>--sw-space-1</code> (4 px) to{" "}
					<code>--sw-space-8</code> (32 px).
				</p>
				<SpellworkCodeBlock
					label="control size example"
					code={
						'<button className="sw-size" data-size="md">Save draft</button>'
					}
				/>
			</section>
			<section className={s.section} id="type" aria-labelledby="type-title">
				<h2 id="type-title">Typography</h2>
				<div className={`${s.plate} ${s.typeSamples}`}>
					<p className="sw-text" data-type="display">
						Letters after dark
					</p>
					<p className="sw-text" data-type="title">
						Expedition archive
					</p>
					<p className="sw-text" data-type="lead">
						A readable voice for the most important sentence on a page.
					</p>
					<p className="sw-text sw-measure">
						Use body type for tables, notes and instructions; choose the heading
						level from the document hierarchy, not the desired font size.
					</p>
					<p className="sw-text" data-type="caption">
						Volume II · Plate 03
					</p>
				</div>
				<SpellworkCodeBlock
					label="typography example"
					code={
						'<h2 className="sw-text" data-type="display">Expedition archive</h2>'
					}
				/>
			</section>
		</>
	);
}
