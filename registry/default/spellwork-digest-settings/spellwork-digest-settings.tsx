"use client";
import { useState } from "react";
import { SpellworkInput } from "../spellwork-input/spellwork-input";
import { SpellworkSwitch } from "../spellwork-switch/spellwork-switch";
import { SpellworkNativeSelect } from "../spellwork-native-select/spellwork-native-select";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
import { SpellworkAlert } from "../spellwork-alert/spellwork-alert";
import "../spellwork-core/generated/spellwork.css";

export type DigestPreferences = {
	delivery: boolean;
	email: string;
	frequency: "daily" | "weekly";
};

export function SpellworkDigestSettings({
	initial,
	onSave,
}: {
	initial: DigestPreferences;
	onSave: (value: DigestPreferences) => void | Promise<void>;
}) {
	const [delivery, setDelivery] = useState(initial.delivery);
	const [email, setEmail] = useState(initial.email);
	const [frequency, setFrequency] = useState(initial.frequency);
	const [status, setStatus] = useState<
		"idle" | "pending" | "success" | "error"
	>("idle");
	return (
		<section className="spellwork-ui" aria-label="Report digest preferences">
			<form
				className="sw-surface sw-assembly"
				onSubmit={async (event) => {
					event.preventDefault();
					if (status === "pending") return;
					setStatus("pending");
					try {
						await onSave({ delivery, email, frequency });
						setStatus("success");
					} catch {
						setStatus("error");
					}
				}}
			>
				<header className="sw-assembly-heading">
					<div>
						<p className="sw-muted">Account / Notifications</p>
						<h3 className="sw-title">Report digest</h3>
					</div>
				</header>
				<div className="sw-assembly-form">
					<SpellworkSwitch
						checked={delivery}
						onChange={(event) => {
							setDelivery(event.target.checked);
							setStatus("idle");
						}}
						disabled={status === "pending"}
					>
						Email digest
					</SpellworkSwitch>
					<SpellworkInput
						label="Delivery email"
						name="email"
						type="email"
						autoComplete="email"
						value={email}
						required={delivery}
						disabled={!delivery || status === "pending"}
						onChange={(event) => {
							setEmail(event.target.value);
							setStatus("idle");
						}}
					/>
					<SpellworkNativeSelect
						label="Frequency"
						name="frequency"
						value={frequency}
						disabled={!delivery || status === "pending"}
						onChange={(event) => {
							const value = event.currentTarget.value;
							if (value === "daily" || value === "weekly") {
								setFrequency(value);
								setStatus("idle");
							}
						}}
					>
						<option value="daily">Daily</option>
						<option value="weekly">Weekly</option>
					</SpellworkNativeSelect>
				</div>
				<div>
					<SpellworkButton type="submit" disabled={status === "pending"}>
						{status === "pending" ? "Saving…" : "Save preferences"}
					</SpellworkButton>
				</div>
				{status === "success" && (
					<SpellworkAlert
						title="Preferences saved"
						tone="success"
						announcement="polite"
					/>
				)}
				{status === "error" && (
					<SpellworkAlert
						title="Preferences could not be saved"
						tone="danger"
						announcement="assertive"
					>
						Try again without losing your edits.
					</SpellworkAlert>
				)}
			</form>
		</section>
	);
}
