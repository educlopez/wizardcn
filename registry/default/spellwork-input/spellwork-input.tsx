"use client";
import type { ComponentProps } from "react";
import {
  InkField,
  describe,
  type InkFieldProps,
} from "../spellwork-core/field";

export function SpellworkInput({
  label,
  hint,
  error,
  id,
  "aria-describedby": details,
  ...props
}: ComponentProps<"input"> & InkFieldProps) {
  return (
    <InkField {...{ id, label, hint, error }}>
      {(field) => (
        <input
          {...field}
          {...props}
          aria-describedby={describe(field["aria-describedby"], details)}
        />
      )}
    </InkField>
  );
}
