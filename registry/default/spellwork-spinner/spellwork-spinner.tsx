import "../spellwork-core/generated/spellwork.css";
export function SpellworkSpinner({ label = "Loading" }: { label?: string }) {
  return (
    <span className="spellwork-ui">
      <span className="sw-spinner" role="status">
        <span className="sw-spinner-mark" aria-hidden="true" />
        {label}
      </span>
    </span>
  );
}
