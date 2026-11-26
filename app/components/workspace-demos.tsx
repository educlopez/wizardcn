"use client";
import { useState } from "react";
import { Sidebar } from "@/registry/default/sidebar/sidebar";
import { Navbar } from "@/registry/default/navbar/navbar";
import {
  Field,
  Select,
  Textarea,
  Check,
  RadioGroup,
  Switch,
} from "@/registry/default/form-controls/form-controls";
import { Input } from "@/registry/default/input/input";
import { Table } from "@/registry/default/table/table";
import { Filters } from "@/registry/default/filters/filters";
import { DataTable } from "@/registry/default/data-table/data-table";
import { Chart } from "@/registry/default/charts/charts";
import {
  FAQ,
  FeatureGrid,
} from "@/registry/default/marketing-sections/marketing-sections";
const links = [
    { label: "Gabinete", href: "/templates/dashboard" },
    { label: "Presentación", href: "/templates/landing" },
  ],
  data = [
    { label: "Atlas", value: 7 },
    { label: "Herbario", value: 5 },
    { label: "Observatorio", value: 3 },
  ];
export function WorkspaceDemo({
  slug,
  alternate = false,
}: {
  slug: string;
  alternate?: boolean;
}) {
  const [q, Q] = useState(""),
    [v, V] = useState("");
  switch (slug) {
    case "sidebar":
      return (
        <Sidebar
          title={alternate ? "Navegación de proyecto" : "Gabinete"}
          links={links}
          current={alternate ? links[0].href : undefined}
        />
      );
    case "navbar":
      return (
        <Navbar
          brand="El Scriptorium"
          home="/"
          links={alternate ? links.slice(0, 1) : links}
        />
      );
    case "form-controls":
      return (
        <div style={{ display: "grid", gap: 12 }}>
          {alternate ? (
            <>
              <Field label="Notas">
                <Textarea />
              </Field>
              <RadioGroup
                name="specimen-priority"
                label="Prioridad"
                options={["Normal", "Preferente"]}
                defaultValue="Normal"
              />
              <Switch>Lectura directa</Switch>
            </>
          ) : (
            <>
              <Field label="Asunto">
                <Input placeholder="Informe semanal" />
              </Field>
              <Field label="Sección">
                <Select>
                  {data.map((d) => (
                    <option key={d.label}>{d.label}</option>
                  ))}
                </Select>
              </Field>
              <Check>Incluir adjunto</Check>
            </>
          )}
        </div>
      );
    case "table":
      return (
        <Table
          caption={alternate ? "Resumen por sección" : "Índice del archivo"}
        >
          <thead>
            <tr>
              <th>Sección</th>
              <th>Partes</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(0, alternate ? 2 : 3).map((d) => (
              <tr key={d.label}>
                <td>{d.label}</td>
                <td>{d.value}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      );
    case "filters": {
      const matches = data.filter(
        (d) =>
          (!v || d.label === v) &&
          d.label.toLowerCase().includes(q.toLowerCase()),
      );
      return (
        <div>
          <Filters
            query={q}
            setQuery={Q}
            value={v}
            setValue={V}
            options={data.map((d) => d.label)}
            label="Sección"
          />
          <p role="status">
            {matches.map((d) => d.label).join(" · ") || "Sin resultados"}
          </p>
        </div>
      );
    }
    case "data-table":
      return (
        <DataTable
          rows={data}
          columns={[
            { id: "name", label: "Sección", value: (d) => d.label },
            { id: "count", label: "Partes", value: (d) => d.value },
          ]}
          rowKey={(d) => d.label}
          caption="Inventario"
          pageSize={alternate ? 1 : 2}
        />
      );
    case "charts":
      return (
        <Chart
          title="Informes por sección"
          kind={alternate ? "line" : "bar"}
          data={data}
        />
      );
    case "marketing-sections":
      return alternate ? (
        <FAQ
          items={[
            {
              question: "¿Dónde está la plantilla?",
              answer: "En la sección Plantillas del sitio.",
            },
          ]}
        />
      ) : (
        <FeatureGrid
          title="El gabinete"
          items={[
            { title: "Correspondencia", body: "Recibe informes de tu equipo." },
            { title: "Archivo", body: "Consulta los registros anteriores." },
          ]}
        />
      );
    default:
      return null;
  }
}
