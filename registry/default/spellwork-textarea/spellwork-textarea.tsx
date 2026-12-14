"use client";
import type { ComponentProps } from "react";
import {
  InkField,
  describe,
  type InkFieldProps,
} from "../spellwork-core/field";

export function SpellworkTextarea({
  label,
  hint,
  error,
  id,
  rows = 3,
  "aria-describedby": details,
  ...props
}: ComponentProps<"textarea"> & InkFieldProps) {
  return (
    <InkField {...{ id, label, hint, error }}>
      {(field) => (
        <textarea
          {...field}
          {...props}
          rows={rows}
          aria-describedby={describe(field["aria-describedby"], details)}
        />
      )}
    </InkField>
  );
}
