import type { ReactNode } from "react";
import "../spellwork-core/generated/spellwork.css";
export function SpellworkAspectRatio({
  ratio = 16 / 9,
  children,
}: {
  ratio?: number;
  children: ReactNode;
}) {
  return (
    <div className="spellwork-ui" style={{ width: "100%" }}>
      <div
        className="sw-ratio"
        style={{
          aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9,
        }}
      >
        <div>{children}</div>
      </div>
    </div>
  );
}
