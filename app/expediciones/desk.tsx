"use client";
import { useState } from "react";
import { Button } from "@/registry/default/button/button";
import { Input } from "@/registry/default/input/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/registry/default/card/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/registry/default/dialog/dialog";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/registry/default/tabs/tabs";
import { Alert, AlertDescription } from "@/registry/default/alert/alert";
import s from "./scene.module.css";

const entries = [
  {
    id: "cielo",
    tab: "Astronomía",
    title: "El meridiano de invierno",
    place: "Observatorio septentrional",
    ref: "XVII",
    notes: [
      [
        "La aguja inmóvil",
        "A la tercera campanada, la aguja dejó de buscar el norte. Señalaba la grieta entre dos losas del observatorio.",
      ],
      [
        "El cielo bajo la piedra",
        "Bajo la losa encontramos una carta celeste. Sus constelaciones coincidían con las del cielo que veríamos seis horas después.",
      ],
    ],
  },
  {
    id: "flora",
    tab: "Herbología",
    title: "El herbario de medianoche",
    place: "Invernadero de poniente",
    ref: "XXI",
    notes: [
      [
        "La hoja de plata",
        "Al caer la noche, el envés del helecho devolvió la luz de la linterna. No cortamos ninguna hoja.",
      ],
      [
        "Una segunda sombra",
        "Al amanecer, la planta proyectaba dos sombras. Guardamos un calco de ambas en el margen del cuaderno.",
      ],
    ],
  },
];
export function ExpeditionDesk() {
  const [names, setNames] = useState(entries.map((e) => e.title)),
    [open, setOpen] = useState(false),
    [draft, setDraft] = useState(""),
    [notice, setNotice] = useState("");
  return (
    <>
      <p>
        <a href="/components/ink-map">Explorar el mapa del claustro →</a>
      </p>
      <Tabs defaultValue="cielo" onValueChange={() => setNotice("")}>
        <TabsList aria-label="Colecciones">
          {entries.map((e) => (
            <TabsTrigger key={e.id} value={e.id}>
              {e.tab}
            </TabsTrigger>
          ))}
        </TabsList>
        {entries.map((entry, i) => (
          <TabsContent key={entry.id} value={entry.id} className={s.workspace}>
            <Card
              variant="featured"
              data-wizardcn-theme="parchment"
              className={s.record}
            >
              <CardHeader>
                <p className={s.ref}>Ficha N.º {entry.ref}</p>
                <CardTitle as="h2">{names[i]}</CardTitle>
              </CardHeader>
              <CardContent>
                <dl>
                  <dt>Procedencia</dt>
                  <dd>{entry.place}</dd>
                  <dt>Contenido</dt>
                  <dd>Dos folios manuscritos</dd>
                </dl>
                <Dialog
                  open={open}
                  onOpenChange={(v) => {
                    setOpen(v);
                    if (v) setDraft(names[i]);
                  }}
                >
                  <DialogTrigger asChild>
                    <Button>Editar ficha</Button>
                  </DialogTrigger>
                  <DialogContent lang="es" closeLabel="Cerrar">
                    <DialogTitle>Editar ficha</DialogTitle>
                    <DialogDescription>
                      El cambio se conserva mientras estés en el archivo.
                    </DialogDescription>
                    <form
                      className={s.form}
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!draft.trim()) return;
                        setNames((prev) =>
                          prev.map((n, j) => (j === i ? draft.trim() : n)),
                        );
                        setOpen(false);
                        setNotice("Título actualizado en el registro.");
                      }}
                    >
                      <label htmlFor={"title-" + entry.id}>
                        Título de la expedición
                      </label>
                      <Input
                        id={"title-" + entry.id}
                        required
                        maxLength={80}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                      />
                      <Button type="submit" disabled={!draft.trim()}>
                        Guardar título
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
            <div className={s.notes}>
              {entry.notes.map(([title, note], j) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{note}</p>
                  <figure className={s.fieldStudy}>
                    <svg
                      viewBox="0 0 180 62"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      {entry.id === "cielo" ? (
                        <g transform={j ? "rotate(-9 90 31)" : undefined}>
                          <ellipse
                            cx="82"
                            cy="31"
                            rx="54"
                            ry="16"
                            transform="rotate(-16 82 31)"
                          />
                          <circle
                            cx="82"
                            cy="31"
                            r="25"
                            strokeDasharray="1 3"
                          />
                          <path d="m13 50 137-37M55 45l19-29 24 18 21-15" />
                          {[
                            [55, 45],
                            [74, 16],
                            [98, 34],
                            [119, 19],
                          ].map(([x, y]) => (
                            <circle
                              key={x}
                              cx={x}
                              cy={y}
                              r="2"
                              fill="currentColor"
                            />
                          ))}
                        </g>
                      ) : (
                        <g
                          transform={
                            j ? "translate(175 0) scale(-1 1)" : undefined
                          }
                        >
                          <path d="M34 54Q81 47 131 9M53 49Q39 43 40 30Q55 33 59 47M68 43Q51 30 57 18Q73 27 75 40M83 35Q71 23 76 12Q90 19 90 31M100 25Q98 13 105 6Q114 17 109 21M65 45Q81 51 94 44Q82 38 70 42M87 34Q104 39 118 30Q105 24 93 30M109 21Q129 25 138 15Q124 12 114 18" />
                        </g>
                      )}
                    </svg>
                    <figcaption>
                      {entry.id === "cielo"
                        ? "Carta del meridiano"
                        : "Estudio de fronda"}{" "}
                      · Fig. {j + 1}
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      {notice && (
        <Alert variant="success" announcement="polite">
          <AlertDescription>{notice}</AlertDescription>
        </Alert>
      )}
    </>
  );
}
