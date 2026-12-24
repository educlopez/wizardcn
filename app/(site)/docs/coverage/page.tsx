import { page } from "../../../seo";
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

export const metadata = page({
	path: "/docs/coverage",
	title: "Compared with shadcn/ui",
	description: "Which shadcn/ui components have a Wizardcn counterpart, with a link to each one.",
});

export default function CoveragePage() {
	return (
		<>
			<h1>Compared with shadcn/ui</h1>
			<p className={s.description}>
				{ready} of {upstream.length} components in the{" "}
				<a
					href="https://ui.shadcn.com/docs/components"
					style={{ textDecoration: "underline" }}
				>
					shadcn/ui catalog
				</a>{" "}
				have a counterpart here.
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
							{!entry && <small>Not yet</small>}
						</li>
					);
				})}
			</ul>
		</>
	);
}
