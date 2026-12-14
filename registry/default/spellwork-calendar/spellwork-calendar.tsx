"use client";
import { DayPicker, type DayPickerProps } from "react-day-picker";
import "react-day-picker/style.css";
import { useSpark } from "../spellwork-core/runtime";
export function SpellworkCalendar(props: DayPickerProps) {
	const cast = useSpark();
	return (
		<div className="spellwork-ui">
			<div
				className="sw-surface sw-calendar"
				onClickCapture={(event) => {
					const clicked = event.target;
					if (!(clicked instanceof Element)) return;
					const day = clicked.closest<HTMLButtonElement>(".rdp-day_button");
					if (day && !day.disabled && !day.closest(".rdp-disabled")) {
						const bounds = day.getBoundingClientRect();
						const panel = event.currentTarget.getBoundingClientRect();
						cast.current?.(event.currentTarget, "rune", {
							tone: "seal",
							origin: {
								x: bounds.left - panel.left + bounds.width / 2,
								y: bounds.top - panel.top + bounds.height / 2,
							},
						});
					}
				}}
			>
				<DayPicker animate navLayout="after" {...props} />
			</div>
		</div>
	);
}
