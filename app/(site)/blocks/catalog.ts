const authTitles = [
	"Centered form",
	"Split cover",
	"Muted backdrop",
	"Image card",
	"Email and providers",
];
const sidebars = [
	[
		"Grouped navigation",
		"A version switcher and searchable links grouped by section.",
	],
	["Collapsible navigation", "The grouped sidebar with expandable sections."],
	["Nested menus", "Navigation with a second layer of library links."],
	["Floating menus", "A floating sidebar with nested links."],
	["Expandable groups", "Expandable groups and nested links."],
	["Dropdown menus", "A section dropdown and sidebar opt-in control."],
	["Icon rail", "A sidebar that collapses to labeled icons."],
	[
		"Inset navigation",
		"An inset content surface and a secondary navigation area.",
	],
	[
		"Nested workspaces",
		"A workspace selector inside the collapsible navigation.",
	],
	["Popover sidebar", "Workspace navigation anchored to a popover."],
	["File tree", "Folders expand to reveal navigable documents."],
	["Calendar sidebar", "The inline date picker changes the visible date."],
	["Dialog sidebar", "Settings navigation inside a dialog."],
	["Right sidebar", "Navigation beside the right edge of the workspace."],
	["Two sidebars", "Navigation on the left and a calendar on the right."],
	[
		"Sticky header",
		"Navigation with a persistent accessible workspace header.",
	],
] as const;
export const blocks = [
	{
		id: "dashboard-01",
		group: "Featured",
		title: "Archive dashboard",
		description:
			"Sidebar, date-scoped totals and chart, searchable report ledger.",
		item: "spellwork-dashboard-block",
	},
	...sidebars.map(
		([title, description], i) =>
			({
				id: "sidebar-" + String(i + 1).padStart(2, "0"),
				group: "Sidebar",
				title,
				description,
				item: "spellwork-sidebar-block",
			}) as const,
	),
	...(["login", "signup"] as const).flatMap((mode) =>
		authTitles.map((label, i) => ({
			id: mode + "-0" + (i + 1),
			group: mode === "login" ? "Login" : "Signup",
			title: label,
			description:
				mode === "login"
					? "A sign-in screen with configurable auth handlers."
					: "An account creation screen with configurable auth handlers.",
			item: "spellwork-auth-block",
			mode,
			variant: (i + 1) as 1 | 2 | 3 | 4 | 5,
		})),
	),
	{
		id: "report-ledger",
		group: "Featured",
		title: "Report ledger",
		description: "A standalone search, filter and sort panel.",
		item: "spellwork-report-ledger",
	},
	{
		id: "digest-settings",
		group: "Featured",
		title: "Digest settings",
		description: "A standalone notification preferences panel.",
		item: "spellwork-digest-settings",
	},
] as const;
