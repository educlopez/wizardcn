"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { libraryGroups, libraryItems } from "../library-data";
import styles from "./library.module.css";

export function LibraryNav() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDetailsElement>(null);
  const active = libraryItems.find((item) => item.href === pathname);

  function close() {
    if (drawer.current) drawer.current.open = false;
  }

  function links() {
    return (
      <nav aria-label="Component categories" className={styles.nav}>
        <Link
          href="/components"
          onClick={close}
          aria-current={pathname === "/components" ? "page" : undefined}
        >
          Overview
        </Link>
        {libraryGroups.map((group) => (
          <div className={styles.navGroup} key={group}>
            <p className="label">{group}</p>
            <ul>
              {libraryItems
                .filter((item) => item.group === group)
                .map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
    );
  }

  return (
    <aside className={styles.sidebar} aria-label="Library navigation">
      <div className={styles.desktopNav}>
        <p className={styles.navTitle}>The index</p>
        {links()}
      </div>
      <details className={styles.mobileNav} ref={drawer}>
        <summary>
          Browse components <span>{active?.title ?? "Overview"}</span>
        </summary>
        {links()}
      </details>
    </aside>
  );
}
