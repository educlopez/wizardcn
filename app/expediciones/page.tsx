import { ExpeditionDesk } from "./desk";
import styles from "./scene.module.css";

export const metadata = { title: "Archivo de expediciones · WizardCN" };
function Observatory() {
  return (
    <svg
      className={styles.plate}
      viewBox="0 0 320 172"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="202" cy="69" r="49" strokeDasharray="1 5" />
      <circle cx="202" cy="69" r="42" opacity=".55" />
      <path
        d="m18 148 38-38 20 17 31-40 39 48 24-25 34 32 25-33 62 43M8 158h301m-282 5h257"
        opacity=".6"
      />
      <path
        d="M116 148h116m-96 0v-41h38v41m-45-40 26-50 26 50Zm20-40V49m-4 39 8-19 9 29m-20 31v-10a4 4 0 0 1 8 0v10Zm35 20v-22h35v22m-39-22 21-25 22 25ZM194 99V80m-5 67v-14h8v14M96 147v-25h25v25m-31-25 18-28 19 28Z"
        strokeWidth="2"
      />
      <path
        d="m48 52 27-21 28 14 21-22m-49 8 7 28m167-20 18 13 20-22"
        opacity=".7"
      />
      {[
        [48, 52],
        [75, 31],
        [103, 45],
        [124, 23],
        [82, 59],
        [249, 39],
        [267, 52],
        [287, 30],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="currentColor" />
      ))}
    </svg>
  );
}
export default function Page() {
  return (
    <main lang="es" className={styles.scene}>
      <div className={styles.desk}>
        <nav className={styles.top}>
          <a href="/">WizardCN</a>
          <a href="/components">Catálogo de componentes →</a>
        </nav>
        <header className={styles.hero}>
          <div>
            <p className={styles.kicker}>
              Gabinete de cartografía · Colección privada
            </p>
            <h1>
              Archivo de <em>expediciones</em>
            </h1>
            <p>
              Cuadernos de campo de la torre norte. Consulta un hallazgo o
              corrige su asiento en el registro.
            </p>
          </div>
          <Observatory />
        </header>
        <ExpeditionDesk />
      </div>
    </main>
  );
}
