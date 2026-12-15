"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AvatarState } from "open-bot-avatar";
import type { BorderBeamColorVariant, BorderBeamSize } from "border-beam";
import { SpellworkBeam } from "@/registry/default/spellwork-beam/spellwork-beam";
import {
	SpellworkVoice,
	useSpellworkMicrophone,
} from "@/registry/default/spellwork-voice/spellwork-voice";
import {
	SpellworkFamiliar,
	familiarKinds,
	houseFamiliars,
	type FamiliarKind,
	type FamiliarMaterial,
} from "@/registry/default/spellwork-familiar/spellwork-familiar";
import {
	SpellworkVeil,
	supportsSpellworkCanvas,
	type SpellworkVeilHandle,
	type SpellworkVeilMode,
} from "@/registry/default/spellwork-veil/spellwork-veil";
import { SpellworkSheet } from "@/registry/default/spellwork-sheet/spellwork-sheet";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkToggleGroup } from "@/registry/default/spellwork-toggle-group/spellwork-toggle-group";
import { SpellworkSelect } from "@/registry/default/spellwork-select/spellwork-select";
import { SpellworkTextarea } from "@/registry/default/spellwork-textarea/spellwork-textarea";
import { useSpellworkMotion } from "@/registry/default/spellwork-fx-core/motion";
import s from "./studio.module.css";

const titleCase = (value: string) => value[0]?.toUpperCase() + value.slice(1);
const folios = [
	{
		title: "The Observatory",
		kind: "eagle",
		number: "I",
		art: "observatory",
		description:
			"A note from the rooftop register. The brass instrument tracks movement in the northern sky.",
	},
	{
		title: "The Passage Atlas",
		kind: "serpent",
		number: "II",
		art: "atlas",
		description:
			"A folded plan of the lower archive, with routes inked between the stone corridors.",
	},
	{
		title: "The Lantern Room",
		kind: "lion",
		number: "III",
		art: "lantern",
		description:
			"A field lantern for reading in the stacks. Its light passes through an engraved brass cage.",
	},
] as const;
function FolioStudio() {
	const ref = useRef<SpellworkVeilHandle>(null),
		book = useRef<HTMLDivElement>(null);
	const [folio, setFolio] = useState(0),
		[mode, setMode] = useState<SpellworkVeilMode>("canvas"),
		[canvas, setCanvas] = useState<boolean>();
	const mayMove = useSpellworkMotion(),
		leaf = folios[folio];
	useEffect(() => setCanvas(supportsSpellworkCanvas()), []);
	const turn = () => {
		const change = () => setFolio((index) => (index + 1) % folios.length);
		const scope = book.current?.getBoundingClientRect();
		if (!ref.current) {
			change();
			return;
		}
		if (scope)
			ref.current.play({
				at: [scope.width * 0.18, scope.height * 0.5],
				change,
			});
		else ref.current.play({ change });
	};
	const capability =
		!mayMove || mode === "off"
			? "Animation off"
			: mode === "canvas" && canvas
				? "HTML-in-Canvas available"
				: "WebGL sweep · no page deformation";
	return (
		<>
			<div className={s.controls}>
				<SpellworkToggleGroup
					label="Folio effect"
					items={[
						{ value: "canvas", label: "HTML-in-Canvas" },
						{ value: "sweep", label: "Sweep only" },
						{ value: "off", label: "Off" },
					]}
					value={[mode]}
					onValueChange={(values) =>
						setMode((values[0] ?? "canvas") as SpellworkVeilMode)
					}
				/>
				<span className={s.tag} role="status">
					{capability}
				</span>
				<SpellworkButton onClick={turn}>Turn folio</SpellworkButton>
			</div>
			<div
				ref={book}
				className={s.folioFrame}
				data-veil-mode={mode}
				data-canvas-support={canvas}
			>
				<SpellworkVeil mode={mode} ref={ref} direction="ltr">
					<article className={s.folio} data-leaf={leaf.number}>
						<div>
							<p className={s.eyebrow}>Archive folio {leaf.number}</p>
							<h3>{leaf.title}</h3>
							<p>{leaf.description}</p>
						</div>
						<figure>
							<img src={`/spellwork/art/${leaf.art}.svg`} alt="" />
							<figcaption>Plate {leaf.number}</figcaption>
						</figure>
					</article>
				</SpellworkVeil>
			</div>
		</>
	);
}
const beamSizes = [
	["md", "Full border"],
	["sm", "Fine border"],
	["line", "Travelling line"],
	["pulse-inner", "Inner pulse"],
	["pulse-outside", "Outer pulse"],
] as const;
const palettes = [
	["gold", "Brass"],
	["forest", "Forest"],
	["ocean", "Moonlight"],
	["colorful", "Prism"],
] as const;
function BeamStudio() {
	const [size, setSize] = useState<BorderBeamSize>("md"),
		[palette, setPalette] = useState<BorderBeamColorVariant>("gold"),
		[running, setRunning] = useState(true);
	return (
		<div className={s.beamGrid}>
			<SpellworkBeam
				trigger="always"
				active={running}
				colorVariant={palette}
				size={size}
				borderRadius={10}
				strength={0.9}
			>
				<article className={s.beamPlate}>
					<p className={s.eyebrow}>Monitoring</p>
					<h3>Archive ward</h3>
					<p>
						The ward draws light around the card without shifting the contents.
					</p>
					<span className={s.tag}>{running ? "Active" : "Paused"}</span>
				</article>
			</SpellworkBeam>
			<SpellworkSheet
				openLabel="Beam settings"
				title="Beam settings"
				closeLabel="Done"
			>
				<div className={s.beamControls}>
					<SpellworkSelect
						label="Beam shape"
						name="beam-shape"
						defaultValue={size}
						options={beamSizes.map(([value, label]) => ({ value, label }))}
						onValueChange={(value) => setSize(value as BorderBeamSize)}
					/>
					<SpellworkSelect
						label="Beam colours"
						name="beam-colours"
						defaultValue={palette}
						options={palettes.map(([value, label]) => ({ value, label }))}
						onValueChange={(value) =>
							setPalette(value as BorderBeamColorVariant)
						}
					/>
					<SpellworkButton
						quiet
						aria-pressed={running}
						onClick={() => setRunning(!running)}
					>
						{running ? "Pause beam" : "Resume beam"}
					</SpellworkButton>
				</div>
			</SpellworkSheet>
		</div>
	);
}
function VoiceStudio({ kind }: { kind: FamiliarKind }) {
	const mic = useSpellworkMicrophone();
	const [mode, setMode] = useState<
		"sample" | "microphone" | "thinking" | "off"
	>("off");
	const [note, setNote] = useState("");
	const mayMove = useSpellworkMotion(),
		start = useRef(0);
	const level = useCallback(() => {
		if (!start.current) return 0;
		const seconds = (performance.now() - start.current) / 1000;
		return Math.max(
			0.04,
			(0.53 + 0.22 * Math.sin(seconds * 4) + 0.17 * Math.sin(seconds * 11)) *
				Math.abs(Math.sin(seconds * 2.35)),
		);
	}, []);
	useEffect(() => {
		if (mode !== "sample") return;
		const timer = setTimeout(() => setMode("off"), 6500);
		return () => clearTimeout(timer);
	}, [mode]);
	const micLive = mode === "microphone" && mic.state === "live";
	const agentState: AvatarState =
		mode === "thinking"
			? "thinking"
			: micLive || mode === "sample"
				? "working"
				: "idle";
	const status =
		mode === "sample"
			? "Synthetic sample · no audio or permissions"
			: mode === "thinking"
				? "Processing animation preview"
				: mode !== "microphone"
					? "Microphone off"
					: micLive
						? "Microphone live · analysed in this browser"
						: mic.state === "requesting"
							? "Waiting for microphone permission"
							: mic.state === "denied"
								? "Permission declined. Try the sample."
								: mic.state === "unsupported"
									? "Microphone unavailable here. Try the sample."
									: mic.state === "error"
										? "Could not open the microphone. Try the sample."
										: "Microphone off";
	return (
		<div className={s.relaySection}>
			<SpellworkVoice
				type="default"
				colorVariant={
					kind === "serpent" || kind === "frog"
						? "forest"
						: kind === "owl" || kind === "eagle"
							? "ice"
							: "gold"
				}
				stream={micLive ? mic.stream : null}
				processing={mode === "thinking"}
				level={mode === "sample" ? level : 0}
				active={micLive || mode === "sample" || mode === "thinking"}
			>
				<div className={s.relay}>
					<div className={s.relayHeader}>
						<SpellworkFamiliar
							kind={kind}
							state={agentState}
							size={84}
							material="fluffy"
							live={mode !== "off"}
						/>
						<div>
							<p className={s.eyebrow}>Local rehearsal</p>
							<h3>Voice relay</h3>
						</div>
					</div>
					<SpellworkTextarea
						label="Relay notes"
						value={note}
						onChange={(event) => setNote(event.currentTarget.value)}
						rows={2}
						placeholder="Notes stay in this tab. The visualizer does not transcribe."
					/>
				</div>
			</SpellworkVoice>
			<div className={s.controls}>
				<SpellworkButton
					quiet
					disabled={mode === "sample"}
					onClick={() => {
						mic.stop();
						start.current = performance.now();
						setMode("sample");
					}}
				>
					Try sample
				</SpellworkButton>
				<SpellworkButton
					quiet
					onClick={() => {
						if (micLive || mic.state === "requesting") {
							mic.stop();
							setMode("off");
						} else {
							setMode("microphone");
							void mic.start();
						}
					}}
				>
					{micLive || mic.state === "requesting"
						? "Stop microphone"
						: "Enable microphone"}
				</SpellworkButton>
				<SpellworkButton
					quiet
					aria-pressed={mode === "thinking"}
					onClick={() => {
						mic.stop();
						setMode(mode === "thinking" ? "off" : "thinking");
					}}
				>
					Preview processing
				</SpellworkButton>
				{(mode === "sample" || mode === "thinking") && (
					<SpellworkButton
						quiet
						onClick={() => {
							mic.stop();
							setMode("off");
						}}
					>
						Stop preview
					</SpellworkButton>
				)}
			</div>
			<p role="status" className={s.status}>
				{status}
				{!mayMove && mode !== "off" ? " · visual motion paused" : ""}
			</p>
		</div>
	);
}
const states = [
	"idle",
	"thinking",
	"working",
	"waiting",
	"blocked",
	"done",
] as const;
function FamiliarStudio({
	kind,
	onChoose,
}: {
	kind: FamiliarKind;
	onChoose: (kind: FamiliarKind) => void;
}) {
	const [state, setState] = useState<AvatarState>("idle"),
		[material, setMaterial] = useState<FamiliarMaterial>("fluffy");
	const house = (value: FamiliarKind) =>
		houseFamiliars.find((entry) => entry.kind === value)?.house;
	return (
		<div className={s.mascotGrid}>
			<div className={s.mascotBench}>
				<div
					className={s.mascotStage}
					data-familiar-specimen={kind}
					data-material={material}
				>
					<SpellworkFamiliar
						kind={kind}
						material={material}
						state={state}
						mood={state === "done" ? "happy" : "neutral"}
						size={192}
					/>
					<div>
						<p className={s.eyebrow}>{house(kind) ?? "Companion"}</p>
						<h3>{titleCase(kind)}</h3>
						<p>Move the pointer near the familiar to see its eyes follow.</p>
						<a
							className={s.jsonLink}
							href={"/spellwork/effects/familiars/" + kind}
						>
							Download avatar JSON
						</a>
					</div>
				</div>

				<SpellworkSheet
					openLabel="Customize familiar"
					title="Customize familiar"
					closeLabel="Done"
				>
					<div className={s.benchControls}>
						<SpellworkSelect
							label="Agent state"
							name="agent-state"
							defaultValue={state}
							options={states.map((value) => ({
								value,
								label: titleCase(value),
							}))}
							onValueChange={(value) => setState(value as AvatarState)}
						/>
						<SpellworkSelect
							label="Finish"
							name="finish"
							defaultValue={material}
							options={[
								{ value: "flat", label: "Illustrated" },
								{ value: "fluffy", label: "Fluffy" },
								{ value: "glass", label: "Glass" },
							]}
							onValueChange={(value) => setMaterial(value as FamiliarMaterial)}
						/>
					</div>
					<div className={s.roster} aria-label="Choose a familiar">
						{familiarKinds.map((id) => (
							<button
								type="button"
								className={s.rosterItem}
								onClick={() => onChoose(id)}
								aria-pressed={kind === id}
								key={id}
							>
							<SpellworkFamiliar kind={id} label="" size={56} material="fluffy" live={id === kind} followPointer={false} />
								<span>
									<strong>{titleCase(id)}</strong>
									<small>{house(id) ?? "Companion"}</small>
								</span>
							</button>
						))}
					</div>
				</SpellworkSheet>
			</div>
		</div>
	);
}
export function EffectPreview({
	slug,
	initial,
}: {
	slug: "beam" | "veil" | "voice" | "familiar";
	initial: FamiliarKind;
}) {
	const [kind, setKind] = useState(initial);
	useEffect(() => setKind(initial), [initial]);
	return (
		<div className={s.specimen} data-effect={slug}>
			{slug === "veil" ? (
				<FolioStudio />
			) : slug === "beam" ? (
				<BeamStudio />
			) : slug === "voice" ? (
				<VoiceStudio kind={kind} />
			) : (
				<FamiliarStudio kind={kind} onChoose={setKind} />
			)}
		</div>
	);
}
