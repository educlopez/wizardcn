"use client";
import { Panel, type SpellworkPanelProps } from "../spellwork-core/panel";
import { SpellworkButton } from "../spellwork-button/spellwork-button";
export function SpellworkDrawer(
  props: Omit<SpellworkPanelProps, "renderButton">,
) {
  return (
    <Panel
      {...props}
      drawer
      renderButton={(button) => <SpellworkButton quiet {...button} />}
    />
  );
}
