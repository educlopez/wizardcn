import type { ComponentProps, ReactNode } from "react";
import "../tokens/tokens.css";
import s from "./disclosure.module.css";

export function Disclosure({
  label,
  children,
  className,
  ...props
}: Omit<ComponentProps<"details">, "children"> & {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <details
      {...props}
      className={className ? s.detail + " " + className : s.detail}
    >
      <summary>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
        >
          <path d="m6 3 5 5-5 5" />
        </svg>
        {label}
      </summary>
      <div>{children}</div>
    </details>
  );
}
