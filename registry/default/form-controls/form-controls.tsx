import type { ComponentProps, ReactNode } from "react";
import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className={s.field}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}
export function Select(props: ComponentProps<"select">) {
  return <select {...props} />;
}
export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={3} {...props} />;
}
export function Check({
  children,
  ...props
}: Omit<ComponentProps<"input">, "type">) {
  return (
    <label className={s.choice}>
      <input type="checkbox" {...props} />
      {children}
    </label>
  );
}
export function Switch(props: Omit<ComponentProps<typeof Check>, "role">) {
  return <Check {...props} role="switch" />;
}
export function RadioGroup({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
}) {
  return (
    <fieldset className={s.checks}>
      <legend>{label}</legend>
      {options.map((v) => (
        <label key={v}>
          <input
            type="radio"
            name={name}
            value={v}
            defaultChecked={v === defaultValue}
          />
          {v}
        </label>
      ))}
    </fieldset>
  );
}
