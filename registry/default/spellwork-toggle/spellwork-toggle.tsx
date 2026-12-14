"use client";
import { useState, type ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkToggle({
	children,
	pressed,
	defaultPressed = false,
	disabled,
	ariaLabel,
	onPressedChange,
}: {
	children: ReactNode;
	pressed?: boolean;
	defaultPressed?: boolean;
	disabled?: boolean;
	ariaLabel?: string;
	onPressedChange?: (pressed: boolean) => void;
}) {
	const [local, setLocal] = useState(defaultPressed),
		active = pressed ?? local;
	return (
		<span className="spellwork-ui">
			<button
				type="button"
				className="sw-tab sw-latched-toggle"
				aria-pressed={active}
				aria-label={ariaLabel}
				disabled={disabled}
				onClick={() => {
					if (pressed === undefined) setLocal(!active);
					onPressedChange?.(!active);
				}}
			>
				<span className="sw-toggle-notch" aria-hidden="true" />
				{children}
			</button>
		</span>
	);
}
