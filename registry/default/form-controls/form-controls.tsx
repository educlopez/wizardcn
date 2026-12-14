"use client";

import {
  cloneElement,
  isValidElement,
  useId,
  type ComponentProps,
  type ReactNode,
} from "react";
import "../tokens/tokens.css";
import s from "./form-controls.module.css";

type Described = {
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentProps<"input">["aria-invalid"];
};
const classList = (base: string, extra?: string) =>
  extra ? base + " " + extra : base;

export function Field({
  label,
  children,
  hint,
  error,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  error?: string;
}) {
  const id = useId();
  const control = isValidElement<Described>(children)
    ? cloneElement(children, {
        "aria-describedby":
          [
            children.props["aria-describedby"],
            hint && id + "-hint",
            error && id + "-error",
          ]
            .filter(Boolean)
            .join(" ") || undefined,
        "aria-invalid": error ? true : children.props["aria-invalid"],
      })
    : children;

  return (
    <div className={s.field}>
      <label className={s.label}>
        <span>{label}</span>
        {control}
      </label>
      {hint && <small id={id + "-hint"}>{hint}</small>}
      {error && (
        <small className={s.error} id={id + "-error"}>
          {error}
        </small>
      )}
    </div>
  );
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select {...props} className={classList(s.control, className)} />;
}
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea rows={3} {...props} className={classList(s.control, className)} />
  );
}
export function Range({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type">) {
  return (
    <input {...props} type="range" className={classList(s.range, className)} />
  );
}
export function FileInput({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type" | "value" | "defaultValue">) {
  return (
    <input {...props} type="file" className={classList(s.file, className)} />
  );
}

export function Check({
  children,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type">) {
  return (
    <label className={s.choice}>
      <input
        {...props}
        className={classList(s.mark, className)}
        type="checkbox"
      />
      {children}
    </label>
  );
}
export function Switch(props: Omit<ComponentProps<typeof Check>, "role">) {
  return <Check {...props} role="switch" />;
}
type RadioOption =
  string | { value: string; label: string; disabled?: boolean };
export function RadioGroup({
  label,
  name,
  options,
  defaultValue,
  value,
  disabled,
  required,
  onValueChange,
}: {
  label: string;
  name: string;
  options: readonly RadioOption[];
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
  onValueChange?: (value: string) => void;
}) {
  return (
    <fieldset className={s.group} disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => {
        const o =
          typeof option === "string"
            ? { label: option, value: option, disabled: false }
            : option;
        return (
          <label className={s.choice} key={o.value}>
            <input
              className={s.mark}
              type="radio"
              name={name}
              value={o.value}
              disabled={o.disabled}
              required={required}
              defaultChecked={
                value === undefined ? defaultValue === o.value : undefined
              }
              checked={value === undefined ? undefined : value === o.value}
              onChange={(event) => {
                if (event.currentTarget.checked) onValueChange?.(o.value);
              }}
            />
            {o.label}
          </label>
        );
      })}
    </fieldset>
  );
}
