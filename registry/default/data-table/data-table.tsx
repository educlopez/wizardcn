"use client";
import { useState, type ReactNode } from "react";
import { Table } from "../table/table";
import s from "../workspace-styles/workspace.module.css";
export type Column<T> = {
  id: string;
  label: string;
  value: (r: T) => string | number;
  render?: (r: T) => ReactNode;
};
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  pageSize = 5,
}: {
  rows: readonly T[];
  columns: readonly Column<T>[];
  rowKey: (r: T) => string;
  caption: string;
  pageSize?: number;
}) {
  const [sort, S] = useState({ id: "", dir: 1 }),
    [page, P] = useState(0),
    col = columns.find((c) => c.id === sort.id),
    size = Math.max(1, Math.trunc(pageSize) || 1),
    pages = Math.max(1, Math.ceil(rows.length / size)),
    index = Math.min(pages - 1, page);
  const sorted = col
    ? [...rows].sort((a, b) => {
        const x = col.value(a),
          y = col.value(b);
        return (
          sort.dir *
          (typeof x === "number" && typeof y === "number"
            ? x - y
            : String(x).localeCompare(String(y), undefined, { numeric: true }))
        );
      })
    : rows;
  return (
    <>
      <Table caption={caption}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.id}
                scope="col"
                aria-sort={
                  sort.id === c.id
                    ? sort.dir === 1
                      ? "ascending"
                      : "descending"
                    : undefined
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    S({ id: c.id, dir: c.id === sort.id ? -sort.dir : 1 });
                    P(0);
                  }}
                >
                  {c.label}
                  {sort.id === c.id ? (sort.dir === 1 ? " ↑" : " ↓") : ""}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.slice(index * size, (index + 1) * size).map((r) => (
            <tr key={rowKey(r)}>
              {columns.map((c) => (
                <td key={c.id}>{c.render ? c.render(r) : c.value(r)}</td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={columns.length}>
                Sin resultados. Prueba con otros filtros.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      <div className={s.pager}>
        <button type="button" disabled={!index} onClick={() => P(index - 1)}>
          Anterior
        </button>
        <span>
          Página {index + 1} de {pages}
        </span>
        <button
          type="button"
          disabled={index + 1 >= pages}
          onClick={() => P(index + 1)}
        >
          Siguiente
        </button>
      </div>
    </>
  );
}
