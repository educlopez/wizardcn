import Link from "next/link";
import { catalog } from "../catalog";
import s from "../docs.module.css";

const upstream = [
	"Accordion",
	"Alert",
	"Alert Dialog",
	"Aspect Ratio",
	"Attachment",
	"Avatar",
	"Badge",
	"Breadcrumb",
	"Bubble",
	"Button",
	"Button Group",
	"Calendar",
	"Card",
	"Carousel",
	"Chart",
	"Checkbox",
	"Code Block",
	"Collapsible",
	"Combobox",
	"Command",
	"Context Menu",
	"Data Table",
	"Date Picker",
	"Dialog",
	"Direction",
	"Drawer",
	"Dropdown Menu",
	"Empty",
	"Field",
	"Hover Card",
	"Input",
	"Input Group",
	"Input OTP",
	"Item",
	"Kbd",
	"Label",
	"Marker",
	"Menubar",
	"Message",
	"Message Scroller",
	"Native Select",
	"Navigation Menu",
	"Pagination",
	"Popover",
	"Progress",
	"Questionnaire",
	"Radio Group",
	"Resizable",
	"Scroll Area",
	"Select",
	"Separator",
	"Sheet",
	"Sidebar",
	"Skeleton",
	"Slider",
	"Spinner",
	"Switch",
	"Table",
	"Tabs",
	"Textarea",
	"Toast",
	"Toggle",
	"Toggle Group",
	"Tooltip",
	"Trace",
	"Typography",
];
const match = (name: string) =>
	catalog.find(
		(entry) => entry.slug === name.toLowerCase().replaceAll(" ", "-"),
	);
const ready = upstream.filter(match).length;

export const metadata = { title: "Catalog coverage · Spellwork" };

export default function CoveragePage() {
	return (
		<>
			<p className={s.crumb}>Components / Coverage</p>
			<h1>Catalog coverage</h1>
			<p className={s.description}>
				{ready} of {upstream.length} components in the{" "}
				<a
					href="https://ui.shadcn.com/docs/components"
					style={{ textDecoration: "underline" }}
				>
					shadcn/ui catalog
				</a>{" "}
				have a Spellwork installation and preview. Spellwork originals are not
				counted toward upstream coverage.
			</p>
			<ul className={s.coverage}>
				{upstream.map((name) => {
					const entry = match(name);
					return (
						<li key={name}>
							{entry ? (
								<Link href={entry.href}>{name}</Link>
							) : (
								<span>{name}</span>
							)}
							<small data-ready={Boolean(entry)}>
								{entry ? "Has a Spellwork entry" : "Pending"}
							</small>
						</li>
					);
				})}
			</ul>
		</>
	);
}
