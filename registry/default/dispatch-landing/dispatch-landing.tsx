import { Navbar } from "../navbar/navbar";
import { ButtonLink } from "../button/button";
import { SealedLetter } from "@/components/sealed-letter/sealed-letter";
import s from "./landing.module.css";

export function DispatchLanding({
  dashboard = "/templates/dashboard",
  home = "/",
}: {
  dashboard?: string;
  home?: string;
}) {
  return (
    <div lang="es" className={s.sheet}>
      <Navbar
        brand="El Scriptorium"
        home={home}
        links={[
          { label: "Cómo funciona", href: "#recorrido" },
          { label: "Abrir gabinete", href: dashboard },
        ]}
      />
      <main>
        <section className={s.hero}>
          <div>
            <p className={s.meta}>
              Oficina de correspondencia · Edición de campo
            </p>
            <h1>
              Del campo
              <br />
              <em>al archivo.</em>
            </h1>
            <p className={s.dek}>
              Un cuaderno para equipos de expedición. Redacta el parte,
              entrégalo sellado y comprueba qué informes quedan por leer.
            </p>
            <ButtonLink size="lg" href={dashboard}>
              Entrar al gabinete
            </ButtonLink>
            <small>Demo local · Sin cuenta</small>
          </div>
          <figure>
            <div className={s.label}>
              Muestra de correspondencia &nbsp; / &nbsp; N.º 01
            </div>
            <SealedLetter
              className={s.letter}
              openLabel="Abrir el parte de muestra"
            >
              <p>Cartografía · Torre norte</p>
              <h2>Paso despejado</h2>
              <p>
                La patrulla ha revisado el claustro. Los tres accesos al archivo
                vuelven a estar abiertos.
              </p>
            </SealedLetter>
            <figcaption>Rompe el sello para leer el parte de campo.</figcaption>
          </figure>
        </section>
        <section id="recorrido" className={s.route}>
          <div>
            <p className={s.meta}>Manual de guardia</p>
            <h2>
              Una jornada
              <br />
              en el gabinete
            </h2>
          </div>
          <ol>
            {[
              [
                "Redactar un parte",
                "Indica el asunto, la sección y la prioridad del informe.",
                "solicitud",
              ],
              [
                "Recibir la correspondencia",
                "Abre el sello o elige la lectura directa. El contador registra lo que queda pendiente.",
                "bandeja",
              ],
              [
                "Volver al original",
                "Busca por asunto o sección y recupera cualquier informe del registro.",
                "registro",
              ],
            ].map(([title, body, hash], i) => (
              <li key={hash}>
                <span>0{i + 1}</span>
                <div>
                  <a href={dashboard + "#" + hash}>{title} →</a>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer>
        El Scriptorium · Los informes de esta demo se guardan solo en tu
        navegador.
      </footer>
    </div>
  );
}
