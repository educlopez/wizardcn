"use client";
import { useId } from "react";
import { usePicker } from "../spellwork-core/use-picker";

export function SpellworkDatePicker({
  label,
  name,
  defaultValue,
  disabled = false,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  disabled?: boolean;
}) {
  const id = useId(),
    ref = usePicker("calendar", String(disabled));
  return (
    <div className="spellwork-ui">
      <div
        className="field picker-field"
        data-calendar-title={"Choose " + label.toLowerCase()}
        ref={ref}
      >
        <label htmlFor={id} id={id + "-label"}>
          {label}
        </label>
        <div className="ink-control native-edge picker-native">
          <input
            id={id}
            name={name}
            type="date"
            defaultValue={defaultValue}
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}
