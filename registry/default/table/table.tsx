import type { ComponentProps } from "react";
import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Table({
  caption,
  children,
  ...props
}: ComponentProps<"table"> & { caption: string }) {
  return (
    <div className={s.scroller}>
      <table
        {...props}
        className={[s.table, props.className].filter(Boolean).join(" ")}
      >
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
