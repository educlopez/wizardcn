"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Navbar } from "../navbar/navbar";
import { SurveyPlate } from "../workspace-styles/survey-plate";
import { Sidebar } from "../sidebar/sidebar";
import {
  Field,
  Select,
  Textarea,
  Check,
  RadioGroup,
  Switch,
} from "../form-controls/form-controls";
import { Filters } from "../filters/filters";
import { DataTable } from "../data-table/data-table";
import { Chart } from "../charts/charts";
import { Input } from "../input/input";
import { Button, ButtonLink } from "../button/button";

import { Alert, AlertTitle, AlertDescription } from "../alert/alert";
import s from "./dashboard.module.css";
type Report = {
  id: string;
  title: string;
  area: string;
  note: string;
  priority: string;
  date: string;
  read: boolean;
  appendix: boolean;
  filed?: boolean;
};
const key = "wizardcn.dispatches.v1";
const areas = ["Cartografía", "Herbología", "Astronomía"];
const seed: Report[] = [
  "Atlas de la torre norte",
  "Inventario de raíces",
  "Órbita del astrolabio",
  "Senderos de invierno",
  "Herbario de cristal",
  "Calendario lunar",
].map((title, i) => ({
  id: "folio-" + i,
  title,
  area: areas[i % 3],
  note: [
    "El equipo ha revisado las rutas y los accesos del ala norte.",
    "Se han registrado las muestras de la última expedición.",
    "Las observaciones están listas para la revisión del gabinete.",
  ][i % 3],
  priority: "Normal",
  date: "2026-11-" + (12 + i),
  read: i > 1,
  appendix: false,
}));
const links = [
  { label: "Correspondencia", href: "#bandeja" },
  { label: "Registro de informes", href: "#registro" },
  { label: "Actividad", href: "#resumen" },
  { label: "Redactar informe", href: "#solicitud" },
];
function valid(r: unknown): r is Report {
  if (!r || typeof r !== "object") return false;
  const o = r as Record<string, unknown>;
  return (
    ["id", "title", "area", "note", "priority", "date"].every(
      (k) => typeof o[k] === "string",
    ) &&
    typeof o.read === "boolean" &&
    typeof o.appendix === "boolean" &&
    (o.filed === undefined || typeof o.filed === "boolean")
  );
}
export function DispatchDashboard({
  home = "/",
  landing = "/templates/landing",
  archive = "/expediciones",
}: {
  home?: string;
  landing?: string;
  archive?: string;
}) {
  const [records, R] = useState(seed),
    [ready, readySet] = useState(false),
    [persist, Persist] = useState(true),
    [active, A] = useState<{
      id: string;
      fly: boolean;
      sealed: boolean;
    } | null>(null),
    [plain, Plain] = useState(false),
    [status, S] = useState(""),
    [query, Q] = useState(""),
    [filter, F] = useState(""),
    [chart, C] = useState<"line" | "bar">("bar");
  const [view, setView] = useState("#bandeja");
  const [needle, search] = useState("");
  const [onlyUnread, limitUnread] = useState(false);
  useEffect(() => {
    const sync = () => {
      const next = links.find((l) => l.href === location.hash)?.href;
      if (!next && location.hash) return;
      setView(next ?? "#bandeja");
      if (next && next !== "#bandeja") A(null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list) && list.every(valid)) R(list);
      }
    } catch {
      Persist(false);
    }
    readySet(true);
  }, []);
  useEffect(() => {
    if (ready && persist)
      try {
        localStorage.setItem(key, JSON.stringify(records));
      } catch {
        Persist(false);
      }
  }, [ready, persist, records]);
  const inbox = records.filter((r) => !r.filed);
  const unread = inbox.filter((r) => !r.read).length,
    selected = records.find((r) => r.id === active?.id) ?? inbox[0];
  const sealed = active?.id === selected?.id ? active?.sealed : !selected?.read;
  const visible = inbox.filter(
    (r) =>
      (!onlyUnread || !r.read) &&
      (r.title + " " + r.area)
        .toLocaleLowerCase()
        .includes(needle.toLocaleLowerCase().trim()),
  );
  function fileReport(r: Report) {
    R((previous) =>
      previous.map((item) =>
        item.id === r.id ? { ...item, filed: !r.filed } : item,
      ),
    );
    A(null);
    S(
      r.filed
        ? "Informe devuelto a correspondencia."
        : "Informe archivado. Puedes recuperarlo desde el registro.",
    );
  }
  const page = links.find((l) => l.href === view)!;
  function mark(id: string) {
    R((old) =>
      old.map((r) => (r.id === id && !r.read ? { ...r, read: true } : r)),
    );
    S("Informe marcado como leído.");
  }
  function receive(
    title: string,
    area: string,
    note: string,
    priority: string,
    date: string,
    appendix: boolean,
  ) {
    const id = crypto.randomUUID();
    R((old) => [
      { id, title, area, note, priority, date, appendix, read: false },
      ...old,
    ]);
    search("");
    A({ id, fly: true, sealed: true });
    S("Ha llegado un informe sin leer: " + title);
  }
  function request(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget,
      d = new FormData(f);
    receive(
      String(d.get("title")).trim(),
      String(d.get("area")),
      String(d.get("note")).trim(),
      String(d.get("priority")),
      String(d.get("date")),
      d.has("appendix"),
    );
    f.reset();
    window.location.hash = "bandeja";
  }
  function select(r: Report) {
    A({ id: r.id, fly: false, sealed: !r.read });
  }
  const filtered = records.filter(
    (r) =>
      (!filter ||
        filter === (r.filed ? "Archivado" : r.read ? "Leído" : "Sin leer")) &&
      (r.title + " " + r.area)
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
  );
  return (
    <div lang="es" className={s.shell}>
      <a className={s.skip} href="#workspace">
        Saltar al contenido
      </a>
      <Navbar
        brand="El Scriptorium"
        home={home}
        links={[
          { label: "Presentación", href: landing },
          { label: "Archivo de expediciones", href: archive },
        ]}
      />
      <div className={s.layout}>
        <div className={s.rail}>
          <SurveyPlate />
          <p className={s.kicker}>Oficina de campo</p>
          <Sidebar
            title="Gabinete de expediciones"
            current={view}
            links={links.map((l) =>
              l.href === "#bandeja"
                ? { ...l, label: l.label + " · " + unread }
                : l,
            )}
          />
          <p className={s.local}>
            Cuaderno local
            <br />
            Guardado en este navegador
          </p>
        </div>
        <main id="workspace" tabIndex={-1} className={s.main}>
          <header className={s.head}>
            <div>
              <p>GABINETE &nbsp; / &nbsp; MESA DE GUARDIA</p>
              <h1>{page.label}</h1>
            </div>
            {view !== "#solicitud" && (
              <ButtonLink href="#solicitud">Redactar informe</ButtonLink>
            )}
          </header>
          <p role="status" className={s.announce}>
            {status}
          </p>
          {!persist && (
            <p>No se pueden guardar los cambios en este navegador.</p>
          )}
          {view === "#bandeja" && (
            <div className={s.desk}>
              <section aria-label="Lista de informes" className={s.queue}>
                <div className={s.tools}>
                  <label>
                    Buscar correspondencia
                    <Input
                      type="search"
                      value={needle}
                      onChange={(e) => search(e.target.value)}
                      placeholder="Asunto o sección"
                    />
                  </label>
                  <button
                    className={s.toggle}
                    aria-pressed={onlyUnread}
                    onClick={() => limitUnread(!onlyUnread)}
                  >
                    Solo sin leer ({unread})
                  </button>
                </div>
                <ul className={s.messages}>
                  {visible.map((r) => (
                    <li key={r.id}>
                      <button
                        aria-current={
                          r.id === selected?.id ? "true" : undefined
                        }
                        onClick={() => select(r)}
                      >
                        <small>
                          {r.area} · {r.read ? "Leído" : "Sin leer"}
                        </small>
                        <strong>{r.title}</strong>
                        <span>{r.date}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {!visible.length && (
                  <p className={s.tools}>No hay informes que coincidan.</p>
                )}
              </section>
              <section
                aria-label="Lector de correspondencia"
                className={s.reader}
              >
                <div className={s.readerhead}>
                  <p className={s.kicker}>Mesa de lectura</p>
                  <span>{unread} sin leer</span>
                  <Button
                    variant="outline"
                    disabled={!ready}
                    onClick={() =>
                      receive(
                        "Parte de la torre norte",
                        "Cartografía",
                        "La patrulla ha verificado los tres accesos al archivo. El paso del claustro vuelve a estar abierto.",
                        "Normal",
                        new Date().toISOString().slice(0, 10),
                        false,
                      )
                    }
                  >
                    Recibir informe de prueba
                  </Button>
                </div>
                {selected && (
                  <div className={s.docket}>
                    <p className={s.kicker}>
                      {selected.filed ? "Copia de archivo" : "Informe de campo"}
                    </p>
                    <h2>{selected.title}</h2>
                    <p>
                      {selected.area} · {selected.date} · Prioridad{" "}
                      {selected.priority.toLowerCase()}
                    </p>
                  </div>
                )}
                <div className={s.perch}>
                  {selected ? (
                    <div
                      key={selected.id + String(active?.fly ?? false)}
                      className={s.mail}
                    >
                      {sealed && plain && !selected.read ? (
                        <Button
                          variant="outline"
                          onClick={() => {
                            mark(selected.id);
                            A({ id: selected.id, fly: false, sealed: false });
                          }}
                        >
                          Leer informe: {selected.title}
                        </Button>
                      ) : (
                        <Alert
                          variant="info"
                          delivery={sealed && !plain ? "owl" : "none"}
                          animateDelivery={active?.fly ?? false}
                          deliverySize="compact"
                          openLabel={"Romper el sello: " + selected.title}
                          onLetterOpen={() => mark(selected.id)}
                          postmark={[
                            selected.area,
                            selected.date,
                            selected.priority,
                          ].join(" · ")}
                        >
                          <AlertTitle>{selected.title}</AlertTitle>
                          <AlertDescription>
                            {selected.note}
                            {selected.appendix && (
                              <p>
                                <a href={archive}>Consultar archivo adjunto</a>
                              </p>
                            )}
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  ) : (
                    <p className={s.empty}>
                      El posadero está libre. Solicita un informe para recibir
                      tu primera carta.
                    </p>
                  )}
                </div>

                <div className={s.tools}>
                  <Switch
                    checked={plain}
                    onChange={(e) => Plain(e.target.checked)}
                  >
                    Lectura sin animación ni sello
                  </Switch>
                  {selected && (
                    <Button
                      variant="outline"
                      disabled={!selected.read || !ready}
                      onClick={() => fileReport(selected)}
                    >
                      {selected.filed
                        ? "Devolver a la bandeja"
                        : "Archivar informe"}
                    </Button>
                  )}
                </div>
              </section>
            </div>
          )}
          {view === "#registro" && (
            <section id="registro" className={s.panel}>
              <Filters
                query={query}
                setQuery={Q}
                value={filter}
                setValue={F}
                options={["Leído", "Sin leer", "Archivado"]}
              />
              <DataTable
                key={query + ":" + filter}
                rows={filtered}
                rowKey={(r) => r.id}
                caption="Selecciona un título para consultarlo en la bandeja."
                columns={[
                  {
                    id: "title",
                    label: "Informe",
                    value: (r) => r.title,
                    render: (r) => (
                      <a href="#bandeja" onClick={() => select(r)}>
                        {r.title}
                      </a>
                    ),
                  },
                  { id: "area", label: "Sección", value: (r) => r.area },
                  { id: "date", label: "Fecha", value: (r) => r.date },
                  {
                    id: "status",
                    label: "Estado",
                    value: (r) =>
                      r.filed ? "Archivado" : r.read ? "Leído" : "Sin leer",
                  },
                ]}
              />
            </section>
          )}
          {view === "#solicitud" && (
            <section id="solicitud" className={s.panel}>
              <h2>Datos del parte</h2>
              <form className={s.form} onSubmit={request}>
                <Field label="Asunto">
                  <Input
                    name="title"
                    required
                    maxLength={80}
                    pattern=".*\S.*"
                    placeholder="Ej. Inventario del invernadero"
                  />
                </Field>
                <Field label="Sección">
                  <Select name="area">
                    {areas.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Fecha del parte">
                  <Input name="date" type="date" required />
                </Field>
                <RadioGroup
                  name="priority"
                  label="Prioridad"
                  options={["Normal", "Preferente"]}
                  defaultValue="Normal"
                />
                <Field label="Contenido del informe">
                  <Textarea name="note" required maxLength={800} />
                </Field>
                <Check name="appendix">Incluir enlace al archivo</Check>
                <Button disabled={!ready} type="submit">
                  Sellar y entregar
                </Button>
              </form>
            </section>
          )}
          {view === "#resumen" && (
            <section className={s.panel}>
              <p className={s.kicker}>Balance del archivo</p>
              <h2>{records.length} informes recibidos</h2>
              <p>
                {unread} pendientes de lectura · {records.length - unread}{" "}
                leídos
              </p>
              <Chart
                title="Distribución por sección"
                kind={chart}
                data={areas.map((label) => ({
                  label,
                  value: records.filter((r) => r.area === label).length,
                }))}
              />
              <Button
                variant="outline"
                onClick={() => C(chart === "bar" ? "line" : "bar")}
              >
                {chart === "bar" ? "Ver línea" : "Ver barras"}
              </Button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
