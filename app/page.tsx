import { ButtonLink } from "@/registry/default/button/button";
import { BrandMark } from "./art";
import { Frontispiece } from "./frontispiece";
import { LandingInstall } from "./landing-install";
import { siteOrigin } from "./site";
import s from "./folio.module.css";

export default function Home() {
  return (
    <div className={s.cover}>
      <header className={s.mast}>
        <a className="brand" href="/">
          <BrandMark />
          WizardCN
        </a>
        <nav aria-label="Main navigation">
          <a href="/spellwork/docs">Components</a>
          <a href="/spellwork">Spellwork</a>

        </nav>
      </header>
      <main>
        <section className={s.spread} aria-labelledby="title">
          <div className={s.copy}>
            <p className={s.folio}>
              The Scriptorium Press &nbsp; / &nbsp; Vol. I
            </p>
            <h1 id="title">
              The art of
              <br />
              <em>interfaces.</em>
            </h1>
            <p className={s.lede}>
              A field guide to building with wax, ink and brass. Editable React
              components for the everyday work of forms, messages and
              dashboards.
            </p>
            <ButtonLink href="/spellwork/docs" size="lg">
              Explore the library
            </ButtonLink>
          </div>
          <Frontispiece />
        </section>
        <section className={s.index}>
          <div>
            <p className={s.folio}>Contents</p>
            <h2>Inside this edition</h2>
          </div>
          <ol>
            {[
              [
                "01",
                "The component library",
                "Controls, navigation and correspondence",
                "/spellwork/docs",
              ],
              [
                "02",
                "The dispatch office",
                "A working inbox for expedition reports",
                "/templates/dashboard",
              ],
              [
                "03",
                "The expedition archive",
                "Explore an illustrated floor plan",
                "/expediciones",
              ],
            ].map(([n, name, detail, url]) => (
              <li key={n}>
                <a href={url}>
                  <small>{n}</small>
                  <span>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </span>
                  <b aria-hidden="true">→</b>
                </a>
              </li>
            ))}
          </ol>
        </section>
        <details className={s.install}>
          <summary>Install the featured letter</summary>
          <LandingInstall itemUrl={siteOrigin + "/r/sealed-letter.json"} />
        </details>
      </main>
      <footer className={s.bottom}>
        WizardCN · Original artwork and foley{" "}
        <a href="/spellwork/blocks">Browse blocks →</a>
      </footer>
    </div>
  );
}
