"use client";
import type { ComponentProps } from "react";
import { useCharm } from "../spellwork-core/runtime";

export function SpellworkButton({
  children,
  type = "button",
  quiet = false,
  sigil = !quiet,
  className,
  ...props
}: ComponentProps<"button"> & { quiet?: boolean; sigil?: boolean }) {
  const ref = useCharm();
  return (
    <span className="spellwork-ui">
      <span
        className="charm"
        ref={ref}
        data-intensity={quiet ? "quiet" : undefined}
      >
        <button
          {...props}
          type={type}
          className={["charm-button", className].filter(Boolean).join(" ")}
        >
          <span className="charm-face">
            {sigil && (
              <svg
                aria-hidden="true"
                className="charm-sigil"
                viewBox="0 0 24 24"
              >
                <path d="M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            )}
            {children}
          </span>
        </button>
      </span>
    </span>
  );
}
