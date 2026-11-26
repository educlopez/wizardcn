import type { Metadata } from "next";
import { Catalog } from "../catalog";
import { libraryItems } from "../library-data";
import styles from "./library.module.css";

export const metadata: Metadata = {
  title: "Component library · WizardCN",
  description:
    "Browse WizardCN's installable React components, from foundations to signature interactions.",
};

export default function ComponentsPage() {
  return (
    <>
      <header className={styles.hero}>
        <p className="label">The WizardCN archive</p>
        <h1>Component library</h1>
        <p>
          Explore {libraryItems.length} installable pieces. Open any entry for a
          live demo, variants, source and the shadcn command.
        </p>
      </header>
      <Catalog placement="index" />
    </>
  );
}
