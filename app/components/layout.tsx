import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "../art";
import { LibraryNav } from "./library-nav";
import styles from "./library.module.css";

export default function ComponentsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={`shell ${styles.shell}`}>
      <a className={styles.skip} href="#library-content">
        Skip to content
      </a>
      <header className="mast">
        <Link className="brand" href="/">
          <BrandMark />
          WizardCN
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/components">Library</Link>
          <a href="/r/registry.json">Registry</a>
        </nav>
      </header>
      <div className={styles.layout}>
        <LibraryNav />
        <main id="library-content" className={styles.content} tabIndex={-1}>
          {children}
        </main>
      </div>
      <footer className="footer">
        <Link href="/">WizardCN</Link>
        <a href="/r/registry.json">shadcn registry</a>
      </footer>
    </div>
  );
}
