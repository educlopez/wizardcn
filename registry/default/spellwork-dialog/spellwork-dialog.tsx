"use client";
import { Panel, type SpellworkPanelProps } from "../spellwork-core/panel";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
export function SpellworkDialog(
  props: Omit<SpellworkPanelProps, "renderButton">,
) {
  return (
    <Panel
      {...props}
      renderButton={(button) => <SpellworkButton quiet {...button} />}
    />
  );
}
