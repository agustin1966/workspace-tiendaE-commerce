"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart-provider";
import { IconBag, IconClose, IconMenu, IconSearch } from "./icons";

const NAV_LINKS = [
  { href: "/tienda", label: "Tienda" },
  { href: "/tienda?categoria=ceramica", label: "Cerámica" },
  { href: "/tienda?categoria=textil", label: "Textil" },
  { href: "/tienda?categoria=iluminacion", label: "Iluminación" },
  { href: "/tienda?categoria=decoracion", label: "Decoración" },
];

export function Header() {
  const { count } = useCart();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/tienda?q=${encodeURIComponent(q)}` : "/tienda");
    setQuery("");
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50">
      <p className="bg-ink px-4 py-2 text-center text-[11px] tracking-[0.08em] text-cream/90">
        Envío gratis a partir de 80 € · Devoluciones gratuitas en 30 días
      </p>

      <div className="border-b border-line/70 bg-cream/90 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          {/* Móvil: menú */}
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden -ml-2 rounded-full p-2 text-ink hover:bg-cream-deep"
          >
            <IconMenu className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="font-display text-[22px] tracking-[0.3em] text-ink sm:text-2xl"
            aria-label="AUREA, ir al inicio"
          >
            AUREA<span className="text-terracotta">.</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Categorías">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-soft transition-colors hover:text-terracotta"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <form onSubmit={submitSearch} className="relative hidden md:block">
              <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar…"
                aria-label="Buscar productos"
                className="w-36 rounded-full border border-line bg-white/60 py-2 pl-9 pr-3 text-sm outline-none transition-all duration-200 placeholder:text-muted/70 focus:w-52 focus:border-ink/30 focus:bg-white"
              />
            </form>

            <Link
              href="/tienda"
              aria-label="Buscar en la tienda"
              className="rounded-full p-2 text-ink hover:bg-cream-deep md:hidden"
            >
              <IconSearch className="h-5 w-5" />
            </Link>

            <Link
              href="/carrito"
              aria-label={`Carrito, ${count} artículos`}
              className="relative rounded-full p-2 text-ink transition-colors hover:bg-cream-deep"
            >
              <IconBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-semibold text-white">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-cream lg:hidden">
          <div className="container-page flex h-16 items-center justify-between border-b border-line/70">
            <span className="font-display text-[22px] tracking-[0.3em]">
              AUREA<span className="text-terracotta">.</span>
            </span>
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMenuOpen(false)}
              className="-mr-2 rounded-full p-2 text-ink hover:bg-cream-deep"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          <div className="container-page flex flex-1 flex-col gap-8 overflow-y-auto py-8">
            <form onSubmit={submitSearch} className="relative">
              <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar en la tienda…"
                aria-label="Buscar productos"
                className="w-full rounded-full border border-line bg-white/70 py-3 pl-11 pr-4 text-sm outline-none focus:border-ink/30 focus:bg-white"
              />
            </form>

            <nav className="flex flex-col gap-1" aria-label="Categorías">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line/60 py-4 font-display text-2xl text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/carrito"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full"
            >
              <IconBag className="h-4 w-4" />
              Ver carrito{count > 0 ? ` (${count})` : ""}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
