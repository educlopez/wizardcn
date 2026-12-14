"use client";
import { useId, useState } from "react";
import { SpellworkSidebarBlock } from "./spellwork-sidebar-block";
import { SpellworkCalendar } from "../spellwork-calendar/spellwork-calendar";
import { SpellworkDialog } from "../spellwork-dialog/spellwork-dialog";
import { SpellworkNativeSelect } from "../spellwork-native-select/spellwork-native-select";
import { SpellworkDropdownMenu } from "../spellwork-dropdown-menu/spellwork-dropdown-menu";
import { SpellworkPopover } from "../spellwork-popover/spellwork-popover";
import { SpellworkTabs } from "../spellwork-tabs/spellwork-tabs";
import { SpellworkSwitch } from "../spellwork-switch/spellwork-switch";

export type SidebarRecipe =
	| "01"
	| "02"
	| "03"
	| "04"
	| "05"
	| "06"
	| "07"
	| "08"
	| "09"
	| "10"
	| "11"
	| "12"
	| "13"
	| "14"
	| "15"
	| "16";
export function SpellworkSidebarRecipe({ recipe }: { recipe: SidebarRecipe }) {
	const gid = useId(),
		overview = gid + "-overview",
		reports = gid + "-reports",
		files = gid + "-files";
	const [mode, setMode] = useState("Archive"),
		[message, setMessage] = useState("Browse the archive conventions."),
		[date, setDate] = useState<Date>();
	const select = (value: string) => setMessage(value);
	const icons = [
		<svg
			key="overview"
			width="17"
			height="17"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
		>
			<path d="M3 9 10 3l7 6v8H3Z" />
		</svg>,
		<svg
			key="reports"
			width="17"
			height="17"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
		>
			<path d="M5 3h7l3 3v11H5zM7 9h6m-6 3h6" />
		</svg>,
	];
	const sections = [
		{
			title: "Archive",
			links: [
				{
					label: "Overview",
					href: "#" + overview,
					current: true,
					icon: icons[0],
				},
				{ label: "Reports", href: "#" + reports, icon: icons[1] },
			],
		},
		{
			title: "Library",
			links: [{ label: "Files", href: "#" + files, icon: icons[1] }],
		},
	];
	const workspaces = (
		<SpellworkNativeSelect
			label="Workspace"
			value={mode}
			onChange={(event) => {
				setMode(event.currentTarget.value);
				select("Showing the " + event.currentTarget.value + " workspace.");
			}}
		>
			<option>Archive</option>
			<option>Observatory</option>
			<option>Workshop</option>
		</SpellworkNativeSelect>
	);
	const submenu = (
		<details open={recipe === "03" || recipe === "04"}>
			<summary>Library</summary>
			<ul>
				<li>
					<a href={"#" + reports}>Field reports</a>
				</li>
				<li>
					<details>
						<summary>Expeditions</summary>
						<ul>
							<li>
								<a href={"#" + overview}>Observatory notes</a>
							</li>
							<li>
								<a href={"#" + files}>West stair plans</a>
							</li>
						</ul>
					</details>
				</li>
			</ul>
		</details>
	);
	const tree = (
		<details open>
			<summary>Workspace files</summary>
			<ul>
				<li>
					<details>
						<summary>Expeditions</summary>
						<ul>
							<li>
								<a
									href={"#" + reports}
									onClick={() => select("Opened observatory-notes.md")}
								>
									observatory-notes.md
								</a>
							</li>
							<li>
								<a
									href={"#" + files}
									onClick={() => select("Opened passage-atlas.svg")}
								>
									passage-atlas.svg
								</a>
							</li>
						</ul>
					</details>
				</li>
				<li>
					<a href={"#" + files} onClick={() => select("Opened README.md")}>
						README.md
					</a>
				</li>
			</ul>
		</details>
	);
	const calendar = (
		<SpellworkCalendar
			mode="single"
			selected={date}
			onSelect={(day) => {
				setDate(day);
				if (day)
					select(
						"Viewing " + day.toLocaleDateString("en-GB", { dateStyle: "long" }),
					);
			}}
		/>
	);
	const destinations = (
		<ul>
			<li>
				<a href={"#" + overview}>Overview</a>
			</li>
			<li>
				<a href={"#" + reports}>Reports</a>
			</li>
			<li>
				<a href={"#" + files}>Files</a>
			</li>
		</ul>
	);
	if (recipe === "10")
		return (
			<div className="spellwork-ui">
				<section className="sw-surface sw-assembly">
					<h3 className="sw-title">Workspace</h3>
					<SpellworkPopover label="Open sidebar" title="Navigation">
						{workspaces}
						<nav aria-label="Workspace pages">{destinations}</nav>
					</SpellworkPopover>
					<p id={overview}>{message}</p>
					<p id={reports}>Field reports</p>
					<p id={files}>Archive files</p>
				</section>
			</div>
		);
	if (recipe === "13")
		return (
			<div className="spellwork-ui">
				<section className="sw-surface sw-assembly">
					<h3 className="sw-title">Workspace settings</h3>
					<SpellworkDialog
						title="Settings"
						openLabel="Open settings"
						closeLabel="Done"
					>
						<SpellworkTabs
							label="Settings navigation"
							orientation="vertical"
							tabs={[
								{
									value: "notifications",
									label: "Notifications",
									content: <SpellworkSwitch>Weekly digest</SpellworkSwitch>,
								},
								{
									value: "visibility",
									label: "Visibility",
									content: (
										<SpellworkSwitch defaultChecked>
											Private archive
										</SpellworkSwitch>
									),
								},
							]}
						/>
					</SpellworkDialog>
				</section>
			</div>
		);
	const variant =
		recipe === "04"
			? "floating"
			: recipe === "07"
				? "rail"
				: recipe === "08"
					? "inset"
					: recipe === "14"
						? "right"
						: recipe === "15"
							? "dual"
							: recipe === "16"
								? "sticky"
								: "standard";
	const navigation =
		recipe === "03" || recipe === "04" || recipe === "05" ? (
			submenu
		) : recipe === "06" ? (
			<>
				<SpellworkDropdownMenu
					label="Project sections"
					items={[
						{
							id: "reports",
							label: "Reports",
							onSelect: () => select("Viewing field reports."),
						},
						{
							id: "files",
							label: "Files",
							onSelect: () => select("Viewing archive files."),
						},
					]}
				/>
				<SpellworkSwitch>Weekly digest</SpellworkSwitch>
			</>
		) : recipe === "07" || recipe === "15" ? (
			workspaces
		) : recipe === "09" ? (
			<details open>
				<summary>Workspaces</summary>
				{workspaces}
				<nav aria-label={"Sections in " + mode}>{destinations}</nav>
			</details>
		) : recipe === "11" ? (
			tree
		) : recipe === "12" ? (
			calendar
		) : undefined;
	return (
		<SpellworkSidebarBlock
			title="Archive handbook"
			sections={["06", "09", "11"].includes(recipe) ? [] : sections}
			variant={variant}
			navigation={navigation}
			versions={
				recipe === "01" || recipe === "02"
					? ["Current", "2025 edition"]
					: undefined
			}
			onVersion={(value) => select("Browsing the " + value + " handbook.")}
			collapsible={recipe === "02" || recipe === "05"}
			auxiliary={recipe === "15" ? calendar : undefined}
			header={
				recipe === "16" ? (
					<nav aria-label="Site header">
						<a href={"#" + reports}>Reports</a>
					</nav>
				) : undefined
			}
		>
			<p id={overview} role="status">
				{message}
			</p>
			<h4 id={reports}>Field reports</h4>
			<p>Review and file expedition notes.</p>
			<h4 id={files}>Archive files</h4>
			<p>Browse working documents and illustrations.</p>
			{recipe === "08" && (
				<nav aria-label="Secondary navigation">
					<a href={"#" + overview}>Back to overview</a>
				</nav>
			)}
		</SpellworkSidebarBlock>
	);
}
