import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkBadge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "success" | "warning" | "danger";
  children: ReactNode;
}) {
  return (
    <span className="spellwork-ui">
      <span className="sw-badge" data-tone={tone}>
        {children}
      </span>
    </span>
  );
}
