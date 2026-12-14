"use client";
import type { ComponentProps, ReactNode } from "react";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkSwitch({
  children,
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "type" | "children" | "role"> & {
  children: ReactNode;
}) {
  const fx = useSpark();
  return (
    <span className="spellwork-ui">
      <label className="feather-control">
        <input
          {...props}
          type="checkbox"
          role="switch"
          onChange={(e) => {
            fx.current?.(
              e.currentTarget.nextElementSibling as HTMLElement,
              "lift",
              { tone: "feather", reverse: !e.currentTarget.checked },
            );
            onChange?.(e);
          }}
        />
        <span className="feather-seat" aria-hidden="true">
          <svg viewBox="0 0 26 26">
            <path d="M4 22Q12 8 23 3L22 11l-4 3 2 1L12 21H6m-2 2L19 8" />
            <path d="m9 17 1-4m3 1 4-1" />
          </svg>
        </span>
        {children}
      </label>
    </span>
  );
}
