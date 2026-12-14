"use client";
import { useSpark } from "../spellwork-core/runtime";
export type SpellworkChoice = {
  value: string;
  label: string;
  disabled?: boolean;
};

export function SpellworkRadioGroup({
  label,
  name,
  options,
  defaultValue,
  value,
  onValueChange,
  disabled = false,
  required = false,
}: {
  label: string;
  name: string;
  options: readonly SpellworkChoice[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
}) {
  const fx = useSpark();
  return (
    <div className="spellwork-ui">
      <fieldset
        disabled={disabled}
        style={{ padding: 0, margin: 0, border: 0 }}
      >
        <legend>{label}</legend>
        {options.map((o) => (
          <label key={o.value} className="seal-control">
            <input
              type="radio"
              name={name}
              value={o.value}
              disabled={o.disabled}
              required={required}
              checked={value === undefined ? undefined : value === o.value}
              defaultChecked={
                value === undefined ? defaultValue === o.value : undefined
              }
              onChange={(e) => {
                if (e.currentTarget.checked) {
                  fx.current?.(
                    e.currentTarget.nextElementSibling as HTMLElement,
                    "stamp",
                    { tone: "wax" },
                  );
                  onValueChange?.(o.value);
                }
              }}
            />
            <span className="wax" aria-hidden="true" />
            {o.label}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
