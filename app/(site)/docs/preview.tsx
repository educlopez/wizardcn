"use client";
import {
	useState,
	type CSSProperties,
	type FormEvent,
	type ReactNode,
} from "react";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkInput } from "@/registry/default/spellwork-input/spellwork-input";
import { SpellworkTextarea } from "@/registry/default/spellwork-textarea/spellwork-textarea";
import { SpellworkFileInput } from "@/registry/default/spellwork-file-input/spellwork-file-input";
import { SpellworkCheckbox } from "@/registry/default/spellwork-checkbox/spellwork-checkbox";
import { SpellworkRadioGroup } from "@/registry/default/spellwork-radio-group/spellwork-radio-group";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { SpellworkSlider } from "@/registry/default/spellwork-slider/spellwork-slider";
import { SpellworkSelect } from "@/registry/default/spellwork-select/spellwork-select";
import { SpellworkDatePicker } from "@/registry/default/spellwork-date-picker/spellwork-date-picker";
import { SpellworkDialog } from "@/registry/default/spellwork-dialog/spellwork-dialog";
import { SpellworkDrawer } from "@/registry/default/spellwork-drawer/spellwork-drawer";
import { SpellworkDisclosure } from "@/registry/default/spellwork-disclosure/spellwork-disclosure";
import type { Slug } from "./catalog";
import { PreviewMore } from "./preview-more";
import { SignaturePreview } from "../signature/previews";
import s from "./docs.module.css";

function FormSample({ children, name }: { children: ReactNode; name: string }) {
	const [message, setMessage] = useState("");
	function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const value = new FormData(e.currentTarget).get(name);
		setMessage(value ? String(value) : "No value selected");
	}
	return (
		<form className={s.specimen} onSubmit={submit}>
			{children}
			<div>
				<SpellworkButton quiet type="submit">
					Show value
				</SpellworkButton>
			</div>
			<output className={s.status}>{message}</output>
		</form>
	);
}
export function Preview({ slug, compact }: { slug: Slug; compact?: boolean }) {
	const [open, setOpen] = useState(false);
	const [light, setLight] = useState(42);
	switch (slug) {
		case "sealed-letter":
		case "owl-post":
		case "ink-map":
		case "potion-meter":
			return <SignaturePreview slug={slug} compact={compact} />;
		case "button":
			return (
				<div className={s.specimen}>
					<div>
						<SpellworkButton aria-pressed={open} onClick={() => setOpen(!open)}>
							Reveal the plate
						</SpellworkButton>
					</div>
					<p role="status" className={s.status}>
						{open ? "Plate revealed · Parchment, brass and candlelight." : ""}
					</p>
					{open && (
						<img
							className={s.revealedPlate}
							src="/spellwork/art/atlas.webp"
							alt="A folded floor plan on a desk, weighed down by a compass, dividers and a candle"
						/>
					)}
				</div>
			);
		case "input":
			return (
				<div className={s.specimen}>
					<SpellworkInput
						label="Workspace name"
						name="name"
						placeholder="North cabinet"
						hint="Type to see the ink trace."
					/>
				</div>
			);
		case "textarea":
			return (
				<div className={s.specimen}>
					<SpellworkTextarea
						label="Notes"
						name="notes"
						placeholder="Record an observation…"
					/>
				</div>
			);
		case "file-input":
			return (
				<div className={s.specimen}>
					<SpellworkFileInput
						label="Attachment"
						name="attachment"
						hint="Files stay on this device."
					/>
				</div>
			);
		case "checkbox":
			return (
				<div className={s.specimen}>
					<SpellworkCheckbox name="review">Require review</SpellworkCheckbox>
				</div>
			);
		case "radio-group":
			return (
				<div className={s.specimen}>
					<SpellworkRadioGroup
						label="Visibility"
						name="visibility"
						options={[
							{ value: "private", label: "Private" },
							{ value: "shared", label: "Shared" },
						]}
						defaultValue="private"
					/>
				</div>
			);
		case "switch":
			return (
				<div className={s.specimen}>
					<SpellworkSwitch name="digest" defaultChecked>
						Weekly digest
					</SpellworkSwitch>
				</div>
			);
		case "slider":
			return (
				<div className={s.specimen}>
					<div
						className={s.lanternPlate}
						style={{ "--lamp-level": light / 100 } as CSSProperties}
					>
						<img src="/spellwork/art/lantern-unlit.webp" width="1600" height="900" alt="A brass lantern on a desk in front of old books" />
						<img className={s.lampLight} src="/spellwork/art/lantern-lit.webp" width="1600" height="900" alt="" />
						<span className={s.lampFlame} aria-hidden="true" />
					</div>
					<SpellworkSlider
						label="Light intensity"
						name="light"
						value={light}
						onChange={(event) => setLight(event.currentTarget.valueAsNumber)}
						format={(n) => n + "%"}
					/>
				</div>
			);
		case "select":
			return (
				<FormSample name="role">
					<SpellworkSelect
						label="Access level"
						name="role"
						options={[
							{ value: "viewer", label: "Viewer" },
							{ value: "editor", label: "Editor" },
							{ value: "admin", label: "Administrator" },
						]}
					/>
				</FormSample>
			);
		case "date-picker":
			return (
				<FormSample name="review">
					<SpellworkDatePicker label="Review date" name="review" />
				</FormSample>
			);
		case "dialog":
			return (
				<SpellworkDialog
					title="Settings summary"
					openLabel="Open dialog"
					description="Choose whether a reviewer is required before filing a new report."
					closeLabel="Done"
				>
					<SpellworkCheckbox defaultChecked>Require review</SpellworkCheckbox>
				</SpellworkDialog>
			);
		case "drawer":
			return (
				<SpellworkDrawer
					title="Digest delivery"
					openLabel="Open drawer"
					description="Manage the delivery frequency from the side panel without leaving the archive."
					closeLabel="Done"
				>
					<SpellworkSwitch defaultChecked>Weekly digest</SpellworkSwitch>
				</SpellworkDrawer>
			);
		case "disclosure":
			return (
				<div className={s.specimen}>
					<SpellworkDisclosure label="About this cabinet">
						Only invited members have access.
					</SpellworkDisclosure>
				</div>
			);
		default:
			return <PreviewMore slug={slug} compact={compact} />;
	}
}
