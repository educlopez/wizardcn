import type { CSSProperties } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkSkeleton({
  width = "100%",
  height = "1rem",
}: {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}) {
  return (
    <div
      className="spellwork-ui"
      style={{ width, maxWidth: "100%" }}
      aria-hidden="true"
    >
      <div className="sw-skeleton" style={{ height }} />
    </div>
  );
}
