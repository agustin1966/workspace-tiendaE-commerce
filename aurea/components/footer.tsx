import Link from "next/link";
import { CATEGORIAS } from "@/lib/types";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-cream/80">
      <div className="container-page">
        <div className="grid gap-10 border-b border-cream/15 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-terracotta">Newsletter</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-cream sm:text-4xl">
              Únete al club AUREA
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed">
              Un correo al mes con novedades, lanzamientos y un 10 % de descuento
              en tu primer pedido. Sin ruido, prometido.
            </p>
          </div>
          <NewsletterForm dark />
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl tracking-[0.3em] text-cream">
              AUREA<span className="text-terracotta">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Objetos para el hogar, hechos a mano por talleres españoles y
              portugueses. Piezas pensadas para durar, no para temporada.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">
              Tienda
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tienda" className="transition-colors hover:text-terracotta">
                  Todos los productos
                </Link>
              </li>
              {CATEGORIAS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/tienda?categoria=${c.slug}`}
                    className="transition-colors hover:text-terracotta"
                  >
                    {c.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">
              Ayuda
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/ayuda#envios" className="transition-colors hover:text-terracotta">
                  Envíos y devoluciones
                </Link>
              </li>
              <li>
                <Link href="/ayuda#cuidado" className="transition-colors hover:text-terracotta">
                  Cuidado de las piezas
                </Link>
              </li>
              <li>
                <Link href="/ayuda#faq" className="transition-colors hover:text-terracotta">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hola@aurea.es"
                  className="transition-colors hover:text-terracotta"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">
              Contacto
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:hola@aurea.es"
                  className="transition-colors hover:text-terracotta"
                >
                  hola@aurea.es
                </a>
              </li>
              <li>Lunes a viernes, 9:00–17:00</li>
              <li>Calle del Almendro 12, Madrid</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-cream/15 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AUREA · Objetos con alma</p>
          <p>Tienda de demostración · Hecho con calma en Madrid</p>
        </div>
      </div>
    </footer>
  );
}
