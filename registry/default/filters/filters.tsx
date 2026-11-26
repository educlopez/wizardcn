"use client";
import "../tokens/tokens.css";
import s from "../workspace-styles/workspace.module.css";
export function Filters({
  query,
  setQuery,
  value,
  setValue,
  options,
  label = "Estado",
}: {
  query: string;
  setQuery: (v: string) => void;
  value: string;
  setValue: (v: string) => void;
  options: readonly string[];
  label?: string;
}) {
  return (
    <div className={s.filter} role="group" aria-label="Filtros">
      <label>
        Buscar
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <label>
        {label}
        <select value={value} onChange={(e) => setValue(e.target.value)}>
          <option value="">Todos</option>
          {options.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setValue("");
        }}
      >
        Limpiar
      </button>
    </div>
  );
}
