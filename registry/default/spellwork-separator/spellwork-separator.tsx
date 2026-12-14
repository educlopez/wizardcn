import "../spellwork-core/generated/spellwork.css";
export function SpellworkSeparator({
  orientation = "horizontal",
  decorative = true,
}: {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}) {
  return (
    <div
      className="spellwork-ui"
      style={
        orientation === "vertical"
          ? { display: "flex", alignSelf: "stretch" }
          : { width: "100%" }
      }
    >
      <div
        className="sw-separator"
        data-vertical={orientation === "vertical" || undefined}
        aria-hidden={decorative || undefined}
        role={decorative ? undefined : "separator"}
        aria-orientation={decorative ? undefined : orientation}
      />
    </div>
  );
}
