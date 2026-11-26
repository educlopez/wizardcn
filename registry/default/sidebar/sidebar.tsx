import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Sidebar({
  title,
  links,
  current,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  current?: string;
}) {
  return (
    <aside className={s.side}>
      <strong>{title}</strong>
      <nav aria-label={title}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={current === l.href ? "location" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
