import type { ReactNode } from "react";
import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Navbar({
  brand,
  home,
  links,
  label = "Principal",
  action,
}: {
  brand: string;
  home: string;
  links: readonly { label: string; href: string }[];
  label?: string;
  action?: ReactNode;
}) {
  return (
    <header className={s.nav}>
      <a href={home} className={s.brand}>
        {brand}
      </a>
      <nav aria-label={label}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      {action}
    </header>
  );
}
