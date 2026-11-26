import { BrandMark } from "../art";
import { LandingInstall } from "../landing-install";
import { siteOrigin } from "../site";
import s from "./editions.module.css";
export const metadata = { title: "Plantillas · WizardCN" };
const editions = [
  [
    "dashboard",
    "dispatch-dashboard",
    "01 / Aplicación",
    "La oficina de correspondencia",
    "Una bandeja para leer, redactar y archivar informes. El registro y las estadísticas se alimentan de esos mismos datos.",
  ],
  [
    "landing",
    "dispatch-landing",
    "02 / Presentación",
    "El Scriptorium",
    "Una página de producto que se puede probar: abre una carta de muestra antes de entrar al gabinete.",
  ],
];
export default function Page() {
  return (
    <div className={s.wrap} lang="es">
      <header>
        <a href="/" className="brand">
          <BrandMark />
          WizardCN
        </a>
        <a href="/components">Componentes →</a>
      </header>
      <main>
        <p className={s.meta}>El archivo de WizardCN</p>
        <h1>Plantillas de campo</h1>
        <p>
          Dos entradas al mismo producto: la página que lo presenta y la
          herramienta que se usa cada día.
        </p>
        <div className={s.editions}>
          {editions.map(([path, id, n, title, desc]) => (
            <article key={id}>
              <a href={"/templates/" + path} aria-label={"Probar " + title}>
                <img
                  src={"/editions/" + path + ".webp"}
                  width="1200"
                  height="800"
                  alt=""
                />
              </a>
              <p className={s.meta}>{n}</p>
              <h2>
                <a href={"/templates/" + path}>{title} →</a>
              </h2>
              <p>{desc}</p>
              <details>
                <summary>Instalar plantilla</summary>
                <LandingInstall
                  id={"install-" + id}
                  itemUrl={siteOrigin + "/r/" + id + ".json"}
                />
              </details>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
