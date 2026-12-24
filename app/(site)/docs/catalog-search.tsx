"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { SpellworkCommandPrimitive as Command } from "@/registry/default/spellwork-command/spellwork-command";
import { SpellworkKbd } from "@/registry/default/spellwork-kbd/spellwork-kbd";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import s from "./search.module.css";

export type SearchEntry = {
	href: string;
	title: string;
	detail: string;
	group: string;
	keywords?: string;
};

function normalize(text: string) {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replace(/[^\p{Letter}\p{Number}]+/gu, " ")
		.trim();
}

function rank(entry: SearchEntry | undefined, search: string) {
	const term = normalize(search);
	if (!entry || !term) return entry ? 1 : 0;
	const title = normalize(entry.title);
	if (title === term) return 1;
	if (title.startsWith(term)) return 0.95;
	if (title.includes(term)) return 0.85;
	const words = term.split(" ");
	const containsAll = (value: string) => {
		const tokens = value.split(" ");
		return words.every((word) =>
			tokens.some((token) => token.startsWith(word)),
		);
	};
	if (containsAll(title)) return 0.8;
	if (
		containsAll(
			normalize(entry.title + " " + entry.group + " " + (entry.keywords ?? "")),
		)
	)
		return 0.6;
	return containsAll(normalize(entry.title + " " + entry.detail)) ? 0.35 : 0;
}

function Lens() {
	return (
		<svg
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			aria-hidden="true"
		>
			<circle cx="8.5" cy="8.5" r="4.5" />
			<path d="m12 12 4 4" strokeLinecap="round" />
		</svg>
	);
}

export function CatalogSearch({
	entries,
}: {
	entries: readonly SearchEntry[];
}) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const input = useRef<HTMLInputElement>(null);
	const returnTo = useRef<HTMLElement | null>(null);
	const selected = useRef<string | null>(null);
	const router = useRouter();
	const pathname = usePathname();
	const byHref = new Map(entries.map((entry) => [entry.href, entry]));

	useEffect(() => {
		const toggle = (event: KeyboardEvent) => {
			if (
				event.defaultPrevented ||
				event.isComposing ||
				event.repeat ||
				event.shiftKey ||
				event.altKey ||
				!(event.metaKey || event.ctrlKey) ||
				event.key.toLowerCase() !== "k"
			)
				return;
			if (
				document.querySelector(
					"dialog[open], [data-reader], [role='alertdialog'][data-state='open']",
				)
			)
				return;
			event.preventDefault();
			if (!open) {
				returnTo.current =
					document.activeElement instanceof HTMLElement
						? document.activeElement
						: null;
				setQuery("");
			}
			setOpen(!open);
		};
		document.addEventListener("keydown", toggle);
		return () => document.removeEventListener("keydown", toggle);
	}, [open]);

	useEffect(() => {
		if (selected.current !== pathname) return;
		selected.current = null;
		document
			.getElementById("spellwork-content")
			?.focus({ preventScroll: true });
	}, [pathname]);

	return (
		<Dialog.Root
			open={open}
			onOpenChange={(next) => {
				if (next) {
					returnTo.current = null;
					setQuery("");
				}
				setOpen(next);
			}}
		>
			<Dialog.Trigger
				className={s.trigger}
				aria-keyshortcuts="Meta+K Control+K"
			>
				<Lens />
				<span>
					Search<span className={s.full}> catalog</span>
				</span>
				<SpellworkKbd className={s.keys}>Ctrl K</SpellworkKbd>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className={s.overlay} />
				<Dialog.Content
					className={s.palette}
					onOpenAutoFocus={(event) => {
						event.preventDefault();
						input.current?.focus();
					}}
					onCloseAutoFocus={(event) => {
						if (selected.current || returnTo.current) {
							event.preventDefault();
							if (!selected.current)
								returnTo.current?.focus({ preventScroll: true });
						}
						returnTo.current = null;
					}}
				>
					<Dialog.Title className={s.visuallyHidden}>
						Search the Spellwork catalog
					</Dialog.Title>
					<Dialog.Description className={s.visuallyHidden}>
						Find components, foundations, blocks and charts. Use the arrow keys
						to browse results.
					</Dialog.Description>
					<Command
						label="Search catalog"
						loop
						filter={(value, search) => rank(byHref.get(value), search)}
					>
						<div className={s.query}>
							<Lens />
							<Command.Input
								ref={input}
								value={query}
								onValueChange={setQuery}
								placeholder="Find a component, token or block…"
							/>
							<Dialog.Close className={s.close} aria-label="Close search">
								<SpellworkKbd>Esc</SpellworkKbd>
							</Dialog.Close>
						</div>
						<Command.List className={s.results}>
							<Command.Empty className={s.empty}>
								No entries match “{query}”. Try a component name or category.
							</Command.Empty>
							{entries.map((entry) => (
								<Command.Item
									className={s.result}
									key={entry.href}
									value={entry.href}
									onSelect={() => {
										if (entry.href === pathname) {
											selected.current = entry.href;
											setOpen(false);
											requestAnimationFrame(() => {
												document
													.getElementById("spellwork-content")
													?.focus({ preventScroll: true });
												selected.current = null;
											});
											return;
										}
										if (!entry.href.startsWith("/spellwork/")) {
											window.location.assign(entry.href);
											return;
										}
										selected.current = entry.href;
										setOpen(false);
										router.push(entry.href);
									}}
								>
									<span>
										<strong>{entry.title}</strong>
										<small>{entry.detail}</small>
									</span>
									<span className={s.group}>{entry.group}</span>
								</Command.Item>
							))}
						</Command.List>
						<div className={s.hint}>
							<span>Arrow keys to browse</span>
							<span>Enter to open</span>
						</div>
					</Command>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
