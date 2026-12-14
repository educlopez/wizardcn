"use client";
import type { ComponentProps, ReactNode } from "react";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkCheckbox({
  children,
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "type" | "children"> & {
  children: ReactNode;
}) {
  const fx = useSpark();
  return (
    <span className="spellwork-ui">
      <label className="seal-control">
        <input
          {...props}
          type="checkbox"
          onChange={(e) => {
            fx.current?.(
              e.currentTarget.nextElementSibling as HTMLElement,
              "stamp",
              { tone: "wax" },
            );
            onChange?.(e);
          }}
        />
        <span className="wax" aria-hidden="true" />
        {children}
      </label>
    </span>
  );
}
