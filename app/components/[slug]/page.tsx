import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LandingInstall } from "../../landing-install";
import { getLibraryItem, libraryItems } from "../../library-data";
import { siteOrigin } from "../../site";
import { CodeBlock } from "../code-block";
import { ComponentDemo, ComponentVariants } from "../component-demos";
import styles from "../library.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return libraryItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getLibraryItem(slug);
  return item
    ? { title: `${item.title} · WizardCN`, description: item.summary }
    : {};
}

const sections = [
  ["demo", "Demo"],
  ["variants", "Variants"],
  ["code", "Code"],
  ["installation", "Installation"],
] as const;

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  const item = getLibraryItem(slug);
  if (!item) notFound();

  // Paths come from the local registry manifest, not the URL.
  const sources = await Promise.all(
    item.files.map(async ({ path }) => ({
      name: basename(path),
      code: await readFile(join(process.cwd(), path), "utf8"),
    })),
  );
  const index = libraryItems.indexOf(item);
  const previous = libraryItems[index - 1];
  const next = libraryItems[index + 1];

  return (
    <>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/components">Library</Link>
        <span aria-hidden="true">/</span>
        <span>{item.group}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{item.title}</span>
      </nav>
      <header className={styles.hero}>
        <p className="label">
          Registry entry / {String(index + 1).padStart(2, "0")}
        </p>
        <h1>{item.title}</h1>
        <p>{item.summary}</p>
      </header>
      <nav aria-label="On this page" className={styles.sectionNav}>
        {sections.map(([id, title]) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
      <section
        className={styles.section}
        id="demo"
        aria-labelledby="demo-title"
      >
        <h2 id="demo-title">Demo</h2>
        <div
          className={
            item.slug === "sealed-letter"
              ? styles.letterStage
              : item.slug === "ink-map"
                ? styles.mapStage
                : styles.inspection
          }
        >
          <ComponentDemo slug={item.slug} />
        </div>
      </section>
      <section
        className={styles.section}
        id="variants"
        aria-labelledby="variants-title"
      >
        <h2 id="variants-title">
          {item.slug === "sealed-letter" || item.slug === "ink-map"
            ? "Variants and modes"
            : "Variants"}
        </h2>
        <ComponentVariants slug={item.slug} />
      </section>
      <section
        className={styles.section}
        id="code"
        aria-labelledby="code-title"
      >
        <h2 id="code-title">Code</h2>
        <p>{item.note}</p>
        <CodeBlock code={item.usage} label="Usage example" />
        <div className={styles.sources}>
          {sources.map((source) => (
            <details key={source.name} className={styles.source}>
              <summary>{source.name}</summary>
              <CodeBlock code={source.code} label={source.name} />
            </details>
          ))}
        </div>
      </section>
      <section
        className={styles.section}
        id="installation"
        aria-labelledby="install-title"
      >
        <h2 id="install-title">Installation</h2>
        <LandingInstall itemUrl={`${siteOrigin}${item.registryPath}`} />
        {item.dependencies.length > 0 && (
          <p>
            Also installed:{" "}
            {item.dependencies.map((dependency) => (
              <code key={dependency}>{dependency}</code>
            ))}
            .
          </p>
        )}
        <p>
          {item.needsTokens
            ? "The command also installs WizardCN’s shared tokens and display font."
            : "The command includes the artwork, scoped styles and the optional foley implementation."}{" "}
          <a href={item.registryPath}>View registry JSON.</a>
        </p>
      </section>
      <nav aria-label="Adjacent components" className={styles.adjacent}>
        {previous && (
          <Link href={previous.href}>
            <span aria-hidden="true">←</span> {previous.title}
          </Link>
        )}
        {next && (
          <Link href={next.href}>
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </>
  );
}
