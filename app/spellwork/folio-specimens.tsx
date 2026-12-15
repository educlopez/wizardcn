"use client";

import { useState } from "react";
import { SpellworkAlert } from "@/registry/default/spellwork-alert/spellwork-alert";
import { SpellworkAvatar } from "@/registry/default/spellwork-avatar/spellwork-avatar";
import { SpellworkBadge } from "@/registry/default/spellwork-badge/spellwork-badge";
import { SpellworkBreadcrumb } from "@/registry/default/spellwork-breadcrumb/spellwork-breadcrumb";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkCalendar } from "@/registry/default/spellwork-calendar/spellwork-calendar";
import { SpellworkChart } from "@/registry/default/spellwork-chart/spellwork-chart";
import { SpellworkCheckbox } from "@/registry/default/spellwork-checkbox/spellwork-checkbox";
import { SpellworkDialog } from "@/registry/default/spellwork-dialog/spellwork-dialog";
import { SpellworkInput } from "@/registry/default/spellwork-input/spellwork-input";
import { SpellworkInputOtp } from "@/registry/default/spellwork-input-otp/spellwork-input-otp";
import { SpellworkKbd } from "@/registry/default/spellwork-kbd/spellwork-kbd";
import { SpellworkProgress } from "@/registry/default/spellwork-progress/spellwork-progress";
import { SpellworkSlider } from "@/registry/default/spellwork-slider/spellwork-slider";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { SpellworkToggle } from "@/registry/default/spellwork-toggle/spellwork-toggle";
import { avatarPhotos } from "./portraits";

export const specimens = [
	["calendar", 304], ["chart", 285], ["input", 250], ["switch", 172], ["badge", 90], ["keys", 78],
	["alert", 230], ["avatar", 88], ["otp", 236], ["slider", 238], ["toggle", 105],
	["progress", 240], ["breadcrumb", 240], ["checkbox", 155], ["button", 140], ["dialog", 162],
] as const;

export type Specimen = typeof specimens[number][0];
export const interactiveSpecimens: ReadonlySet<Specimen> = new Set([
	"calendar", "input", "switch", "otp", "slider", "toggle", "breadcrumb", "checkbox", "button", "dialog",
]);
const date = new Date(2026, 11, 14);
const inventory = [{ label: "Maps", value: 7 }, { label: "Letters", value: 15 }, { label: "Reports", value: 11 }];

function CalendarSpecimen({ interactive }: { interactive: boolean }) {
	const [selected, setSelected] = useState<Date | undefined>(date);
	return interactive
		? <SpellworkCalendar mode="single" defaultMonth={date} selected={selected} onSelect={setSelected} />
		: <SpellworkCalendar mode="single" month={date} selected={date} />;
}

function CharmSpecimen({ interactive }: { interactive: boolean }) {
	const [cast, setCast] = useState(false);
	return <SpellworkButton onClick={interactive ? () => setCast(true) : undefined}>{cast ? "Charm cast" : "Cast charm"}</SpellworkButton>;
}

function CodeSpecimen({ interactive }: { interactive: boolean }) {
	const [value, setValue] = useState(interactive ? "" : "1408");
	return <SpellworkInputOtp label="Verification code" length={4} value={value} onChange={setValue} readOnly={!interactive} />;
}

export function FolioSpecimen({ kind, interactive = false }: { kind: Specimen; interactive?: boolean }) {
	switch (kind) {
		case "calendar": return <CalendarSpecimen interactive={interactive} />;
		case "chart": return <SpellworkChart title="Archive activity" series={inventory} />;
		case "input": return <SpellworkInput label="Workspace name" defaultValue="Midnight Archive" readOnly={!interactive} />;
		case "switch": return <SpellworkSwitch defaultChecked>Require review</SpellworkSwitch>;
		case "badge": return <SpellworkBadge tone="success">Reviewed</SpellworkBadge>;
		case "keys": return <SpellworkKbd>Ctrl K</SpellworkKbd>;
		case "alert": return <SpellworkAlert title="Report delivered" tone="success" />;
		case "avatar": return <SpellworkAvatar src={avatarPhotos.alma.src} name="Archive keeper" size={70} />;
		case "otp": return <CodeSpecimen interactive={interactive} />;
		case "slider": return <SpellworkSlider label="Intensity" defaultValue={72} format={(n) => `${n}%`} />;
		case "toggle": return <SpellworkToggle defaultPressed>Pin report</SpellworkToggle>;
		case "progress": return <SpellworkProgress label="Indexing" value={68} />;
		case "breadcrumb": return <SpellworkBreadcrumb items={[{ label: "Archive", href: "/spellwork/blocks" }, { label: "Reports", href: "/spellwork/docs/data-table" }]} />;
		case "checkbox": return <SpellworkCheckbox defaultChecked>Include attachments</SpellworkCheckbox>;
		case "button": return <CharmSpecimen interactive={interactive} />;
		case "dialog": return (
			<SpellworkDialog title="Archive settings" openLabel="Open settings">
				{interactive && <SpellworkSwitch defaultChecked>Weekly digest</SpellworkSwitch>}
			</SpellworkDialog>
		);
	}
}
