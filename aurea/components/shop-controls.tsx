"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconSearch } from "./icons";

export function ShopSearch({ initial = "" }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/tienda?q=${encodeURIComponent(q)}` : "/tienda");
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full sm:max-w-xs">
      <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar en la tienda…"
        aria-label="Buscar productos"
        className="w-full rounded-full border border-line bg-white/70 py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-muted/60 focus:border-ink/40 focus:bg-white"
      />
    </form>
  );
}

export function SortSelect({
  value,
  categoria,
  q,
}: {
  value: string;
  categoria: string;
  q: string;
}) {
  const router = useRouter();

  function handleChange(next: string) {
    const params = new URLSearchParams();
    if (categoria && categoria !== "todo") params.set("categoria", categoria);
    if (q) params.set("q", q);
    if (next && next !== "relevancia") params.set("sort", next);
    const qs = params.toString();
    router.push(qs ? `/tienda?${qs}` : "/tienda");
  }

  return (
    <label className="inline-flex items-center gap-2 text-sm text-muted">
      <span className="hidden sm:inline">Ordenar</span>
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="rounded-full border border-line bg-white/70 px-3 py-2 text-sm text-ink outline-none transition focus:border-ink/40 focus:bg-white"
        aria-label="Ordenar productos"
      >
        <option value="relevancia">Relevancia</option>
        <option value="novedades">Novedades</option>
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
      </select>
    </label>
  );
}
