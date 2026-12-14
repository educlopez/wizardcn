"use client";
import type { ComponentProps, ReactNode } from "react";
import { useSpark } from "../spellwork-core/runtime";

export function SpellworkDisclosure({
  label,
  children,
  onToggle,
  ...props
}: ComponentProps<"details"> & { label: ReactNode }) {
  const fx = useSpark();
  return (
    <div className="spellwork-ui">
      <details
        {...props}
        className={["disclosure", props.className].filter(Boolean).join(" ")}
        onToggle={(e) => {
          if (e.currentTarget.open)
            fx.current?.(e.currentTarget, "unfold", { tone: "wax" });
          onToggle?.(e);
        }}
      >
        <summary>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M9 10a3 3 0 1 1 6 0c0 1.2-.5 2-1.3 2.6L16 18H8l2.3-5.4A3 3 0 0 1 9 10Z" />
          </svg>
          {label}
        </summary>
        <div>{children}</div>
      </details>
    </div>
  );
}
