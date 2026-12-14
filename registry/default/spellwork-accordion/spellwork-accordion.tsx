"use client";
import { useId, type ReactNode } from "react";
import { SpellworkCollapsible } from "../spellwork-collapsible/spellwork-collapsible";
export function SpellworkAccordion({
  items,
  multiple = false,
  defaultOpenId,
}: {
  items: readonly { id: string; label: string; content: ReactNode }[];
  multiple?: boolean;
  defaultOpenId?: string;
}) {
  const group = useId();
  return (
    <div style={{ display: "grid", gap: ".4rem" }}>
      {items.map((i) => (
        <SpellworkCollapsible
          key={i.id}
          name={multiple ? undefined : group}
          label={i.label}
          open={defaultOpenId === i.id ? true : undefined}
        >
          {i.content}
        </SpellworkCollapsible>
      ))}
    </div>
  );
}
