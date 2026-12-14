"use client";
import * as Tabs from "@radix-ui/react-tabs";
import { useRef, type ReactNode } from "react";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkTabs({
	label,
	tabs,
	defaultValue,
	value,
	onValueChange,
	variant = "engraved",
	orientation = "horizontal",
	toolbar,
}: {
	label: string;
	tabs: readonly {
		value: string;
		label: string;
		content: ReactNode;
		disabled?: boolean;
	}[];
	defaultValue?: string;
	value?: string;
	onValueChange?: (value: string) => void;
	variant?: "engraved" | "ink" | "folio";
	orientation?: "horizontal" | "vertical";
	toolbar?: ReactNode;
}) {
	const list = useRef<HTMLDivElement>(null),
		cast = useSpark();
	const triggers = (
		<Tabs.List ref={list} className="sw-tab-list" aria-label={label}>
			{tabs.map((t) => (
				<Tabs.Trigger
					key={t.value}
					value={t.value}
					data-sigil-value={t.value}
					disabled={t.disabled}
					className="sw-tab"
				>
					{t.label}
				</Tabs.Trigger>
			))}
		</Tabs.List>
	);
	return (
		<div className="spellwork-ui">
			<Tabs.Root
				data-variant={variant}
				className="sw-tabs"
				orientation={orientation}
				defaultValue={defaultValue ?? tabs.find((t) => !t.disabled)?.value}
				value={value}
				onValueChange={(next) => {
					const tab = Array.from(
						list.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
					).find((button) => button.dataset.sigilValue === next);
					cast.current?.(tab, "trace", { tone: "seal" });
					onValueChange?.(next);
				}}
				activationMode="manual"
			>
				{toolbar ? (
					<div className="sw-tab-toolbar">
						{triggers}
						{toolbar}
					</div>
				) : (
					triggers
				)}
				{tabs.map((t) => (
					<Tabs.Content key={t.value} value={t.value} className="sw-tab-panel">
						{t.content}
					</Tabs.Content>
				))}
			</Tabs.Root>
		</div>
	);
}
