import registry from "@/registry.json";
import { more } from "./catalog-more";
import { finalEntries } from "./catalog-final";

const specs = [
	[
		"sealed-letter",
		"Signature",
		"SealedLetter",
		'<SealedLetter openLabel="Open the invitation">\n  <h2>You are invited</h2>\n  <a href="/join">Join the workspace</a>\n</SealedLetter>',
	],
	[
		"owl-post",
		"Signature",
		"OwlPost",
		'<OwlPost postmark="North tower">\n  <p>Your report is ready.</p>\n</OwlPost>',
	],
	[
		"ink-map",
		"Signature",
		"InkMap",
		'<InkMap\n  label="The archive"\n  destinations={[\n    { id: "reports", title: "Reports", href: "/reports", x: 200, y: 160 },\n    { id: "team", title: "Team", href: "/team", x: 600, y: 320 },\n  ]}\n/>',
	],
	[
		"potion-meter",
		"Signature",
		"PotionMeter",
		'<PotionMeter label="Storage used" value={64} tone="moonwater" />',
	],
	[
		"button",
		"Actions",
		"SpellworkButton",
		'<SpellworkButton type="submit">Save settings</SpellworkButton>',
	],
	[
		"input",
		"Forms",
		"SpellworkInput",
		'<SpellworkInput name="email" label="Email" type="email" />',
	],
	[
		"textarea",
		"Forms",
		"SpellworkTextarea",
		'<SpellworkTextarea name="notes" label="Notes" rows={4} />',
	],
	[
		"file-input",
		"Forms",
		"SpellworkFileInput",
		'<SpellworkFileInput name="attachment" label="Attachment" hint="Files stay on this device." />',
	],
	[
		"checkbox",
		"Forms",
		"SpellworkCheckbox",
		'<SpellworkCheckbox name="review">Require review</SpellworkCheckbox>',
	],
	[
		"radio-group",
		"Forms",
		"SpellworkRadioGroup",
		'<SpellworkRadioGroup label="Access" name="access" defaultValue="private" options={[{ value: "private", label: "Private" }, { value: "shared", label: "Shared" }]} />',
	],
	[
		"switch",
		"Forms",
		"SpellworkSwitch",
		'<SpellworkSwitch name="digest" defaultChecked>Weekly digest</SpellworkSwitch>',
	],
	[
		"slider",
		"Forms",
		"SpellworkSlider",
		'<SpellworkSlider name="light" label="Light intensity" defaultValue={42} format={(value) => `${value}%`} />',
	],
	[
		"select",
		"Forms",
		"SpellworkSelect",
		'<SpellworkSelect label="Access level" name="role" options={[{ value: "viewer", label: "Viewer" }, { value: "editor", label: "Editor" }]} />',
	],
	[
		"date-picker",
		"Forms",
		"SpellworkDatePicker",
		'<SpellworkDatePicker label="Review date" name="review" />',
	],
	[
		"dialog",
		"Overlays",
		"SpellworkDialog",
		'<SpellworkDialog title="Settings summary" openLabel="Open dialog" description="Review the settings for this cabinet." />',
	],
	[
		"drawer",
		"Overlays",
		"SpellworkDrawer",
		'<SpellworkDrawer title="Digest delivery" openLabel="Open drawer" description="Weekly summaries are enabled." />',
	],
	[
		"disclosure",
		"Overlays",
		"SpellworkDisclosure",
		'<SpellworkDisclosure label="About this cabinet">Only invited members have access.</SpellworkDisclosure>',
	],
	...more,
	...finalEntries,
	[
		"veil",
		"Effects",
		"SpellworkVeil, type SpellworkVeilHandle",
		'const veil = useRef<SpellworkVeilHandle>(null);\n\n<button onClick={() => veil.current?.play({ change: showNextPage })}>Next page</button>\n<SpellworkVeil ref={veil} mode="canvas" style={{ height: 300 }}>\n  <Article />\n</SpellworkVeil>',
	],
	[
		"beam",
		"Effects",
		"SpellworkBeam",
		'<SpellworkBeam trigger="intent"><button>View report</button></SpellworkBeam>',
	],
	[
		"voice",
		"Effects",
		"SpellworkVoice",
		"<SpellworkVoice active={listening} stream={stream}><MessageComposer /></SpellworkVoice>",
	],
	[
		"familiar",
		"Effects",
		"SpellworkFamiliar",
		'<SpellworkFamiliar kind="eagle" state="working" size={80} />',
	],
] as const;

export const groups = [
	"Signature",
	"Actions",
	"Forms",
	"Navigation",
	"Overlays",
	"Data",
	"Feedback",
	"Surfaces",
	"Effects",
] as const;
export type Slug = (typeof specs)[number][0];

export const catalog = specs.map(([slug, group, exported, example]) => {
	const name = group === "Signature" ? slug : "spellwork-" + slug;
	const entry = registry.items.find((i) => i.name === name);
	if (!entry) throw new Error("Missing registry component: " + name);
	// Sealed Letter installs one level up; every other item shares a folder.
	const folder = slug === "sealed-letter" ? "" : "wizardcn/";
	return {
		slug,
		group,
		name,
		title: entry.title.replace("Spellwork ", ""),
		description: entry.description,
		source: entry.files[0].path,
		href: "/spellwork/docs/" + slug,
		example: `import { ${exported} } from "@/components/${folder}${name}/${name}";\n\n${example}`,
	};
});
