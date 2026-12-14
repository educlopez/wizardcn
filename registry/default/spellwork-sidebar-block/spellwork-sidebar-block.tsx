"use client";
import { useId, useState, type ReactNode } from "react";
import { SpellworkInput } from "../spellwork-input/spellwork-input";
import { SpellworkNativeSelect } from "../spellwork-native-select/spellwork-native-select";
import "../spellwork-core/generated/spellwork.css";

type Section = {
	title: string;
	links: readonly {
		label: string;
		href: string;
		current?: boolean;
		icon?: ReactNode;
	}[];
};
export function SpellworkSidebarBlock({
	title,
	sections,
	versions = [],
	onVersion,
	collapsible = false,
	children,
	variant = "standard",
	navigation,
	auxiliary,
	header,
}: {
	title: string;
	sections: readonly Section[];
	versions?: readonly string[];
	onVersion?: (version: string) => void;
	collapsible?: boolean;
	children: ReactNode;
	variant?:
		| "standard"
		| "floating"
		| "inset"
		| "rail"
		| "right"
		| "dual"
		| "sticky";
	navigation?: ReactNode;
	auxiliary?: ReactNode;
	header?: ReactNode;
}) {
	const id = useId(),
		[open, setOpen] = useState(true),
		[query, setQuery] = useState("");
	const term = query.trim().toLowerCase();
	const filtered = sections
		.map((section) => ({
			...section,
			links: section.links.filter((link) =>
				(section.title + " " + link.label).toLowerCase().includes(term),
			),
		}))
		.filter((section) => section.links.length > 0);
	const rail = variant === "rail" && !open;
	const renderLinks = (section: Section) => (
		<ul>
			{section.links.map((link) => (
				<li key={link.href}>
					<a
						href={link.href}
						aria-label={rail ? link.label : undefined}
						title={rail ? link.label : undefined}
						aria-current={link.current ? "page" : undefined}
					>
						{rail ? (
							<span aria-hidden="true">
								{link.icon ?? link.label.slice(0, 1)}
							</span>
						) : (
							link.label
						)}
					</a>
				</li>
			))}
		</ul>
	);
	return (
		<div className="spellwork-ui">
			<div className="sw-surface sw-site-frame" data-layout={variant}>
				<header>
					<h3 className="sw-title">{title}</h3>
					{header}
					<button
						type="button"
						className="sw-tab"
						aria-expanded={open}
						aria-controls={id}
						onClick={() => setOpen(!open)}
					>
						{variant === "rail"
							? open
								? "Collapse to icons"
								: "Expand navigation"
							: open
								? "Hide navigation"
								: "Show navigation"}
					</button>
				</header>
				<div
					className="sw-site-grid"
					data-nav={rail ? "rail" : open}
					data-secondary={!!auxiliary}
				>
					<aside
						id={id}
						className="sw-sidebar sw-scrollbar"
						hidden={!open && !rail}
					>
						{open && (
							<>
								{versions.length > 0 && (
									<SpellworkNativeSelect
										label="Version"
										onChange={(event) => onVersion?.(event.currentTarget.value)}
									>
										{versions.map((version) => (
											<option key={version}>{version}</option>
										))}
									</SpellworkNativeSelect>
								)}
								{sections.length > 0 && (
									<SpellworkInput
										label="Search navigation"
										type="search"
										value={query}
										onChange={(event) => setQuery(event.currentTarget.value)}
									/>
								)}
								{navigation}
							</>
						)}
						<nav aria-label={title}>
							{filtered.map((section) =>
								collapsible && !rail ? (
									<details key={section.title} open={term ? true : undefined}>
										<summary>{section.title}</summary>
										{renderLinks(section)}
									</details>
								) : (
									<div key={section.title}>
										{!rail && <p className="sw-muted">{section.title}</p>}
										{renderLinks(section)}
									</div>
								),
							)}
							{term && filtered.length === 0 && (
								<p role="status">No matching destinations.</p>
							)}
						</nav>
					</aside>
					<div className="sw-site-content">{children}</div>
					{auxiliary && open && (
						<aside
							className="sw-sidebar sw-scrollbar sw-site-secondary"
							aria-label="Secondary panel"
						>
							{auxiliary}
						</aside>
					)}
				</div>
			</div>
		</div>
	);
}
