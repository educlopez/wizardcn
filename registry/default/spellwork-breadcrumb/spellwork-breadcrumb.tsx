import "../spellwork-core/generated/spellwork.css";
export function SpellworkBreadcrumb({
  items,
  label = "Breadcrumb",
}: {
  items: readonly { label: string; href: string }[];
  label?: string;
}) {
  return (
    <nav className="spellwork-ui" aria-label={label}>
      <ol className="sw-crumbs">
        {items.map((item, i) => (
          <li key={item.href + i}>
            {i === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <a href={item.href}>{item.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
