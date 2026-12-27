"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { QuantityStepper } from "@/components/quantity-stepper";
import { ProductCard } from "@/components/product-card";
import { IconArrowRight, IconBag, IconTrash } from "@/components/icons";
import { euros } from "@/lib/format";
import { COSTE_ENVIO_ESTANDAR, ENVIO_GRATIS_DESDE } from "@/lib/shipping";
import type { Product } from "@/lib/types";

export function CartContents({ recomendados }: { recomendados: Product[] }) {
  const { items, ready, subtotal, updateQuantity, removeItem } = useCart();

  const envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTE_ENVIO_ESTANDAR;
  const total = subtotal + envio;
  const faltan = Math.max(0, ENVIO_GRATIS_DESDE - subtotal);
  const progreso = Math.min(100, (subtotal / ENVIO_GRATIS_DESDE) * 100);

  const sugerencias = recomendados
    .filter((p) => !items.some((i) => i.slug === p.slug))
    .slice(0, 4);

  const bloqueSugerencias =
    sugerencias.length > 0 ? (
      <section className="container-page mt-16 border-t border-line/70 pt-12 lg:mt-20">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">
          Completa tu pedido
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {sugerencias.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    ) : null;

  if (!ready) {
    return (
      <div className="container-page flex min-h-[50vh] items-center justify-center py-20">
        <p className="text-sm text-muted">Cargando tu carrito…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <div className="container-page flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-deep text-terracotta">
            <IconBag className="h-7 w-7" />
          </span>
          <h1 className="mt-6 font-display text-3xl text-ink">Tu carrito está vacío</h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Todavía no has añadido ningún objeto. Explora la tienda y encuentra
            esa pieza que le falta a tu casa.
          </p>
          <Link href="/tienda" className="btn-primary mt-8">
            Explorar la tienda
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {bloqueSugerencias}
      </>
    );
  }

  return (
    <>
      <div className="container-page py-10 lg:py-14">
        <header className="flex items-end justify-between gap-4 border-b border-line/70 pb-6">
          <div>
            <p className="eyebrow">Tu selección</p>
            <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Carrito</h1>
          </div>
          <p className="text-sm text-muted">
            {items.length} {items.length === 1 ? "pieza" : "piezas"}
          </p>
        </header>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
          {/* Líneas */}
          <div>
            <ul className="divide-y divide-line/70">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 py-5 sm:gap-6">
                  <Link
                    href={`/producto/${item.slug}`}
                    className="shrink-0 overflow-hidden rounded-xl bg-cream-deep"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      className="h-28 w-24 object-cover sm:h-32 sm:w-28"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/producto/${item.slug}`}
                          className="font-display text-lg leading-snug text-ink transition-colors hover:text-terracotta"
                        >
                          {item.nombre}
                        </Link>
                        <p className="mt-1 text-sm text-muted">
                          {euros(item.precio)} / unidad
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        aria-label={`Eliminar ${item.nombre} del carrito`}
                        className="shrink-0 rounded-full p-2 text-muted transition-colors hover:bg-cream-deep hover:text-terracotta"
                      >
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                      <QuantityStepper
                        small
                        value={item.cantidad}
                        max={Math.max(item.stock, item.cantidad)}
                        onChange={(v) => updateQuantity(item.slug, v)}
                      />
                      <p className="font-semibold text-ink">
                        {euros(item.precio * item.cantidad)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/tienda"
              className="mt-6 inline-flex items-center gap-2 text-sm text-ink-soft underline-offset-4 transition-colors hover:text-terracotta hover:underline"
            >
              <IconArrowRight className="h-4 w-4 rotate-180" />
              Seguir comprando
            </Link>
          </div>

          {/* Resumen */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="card p-6">
              <h2 className="font-display text-xl text-ink">Resumen del pedido</h2>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium text-ink">{euros(subtotal)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted">Envío estándar</span>
                  <span className="font-medium text-ink">
                    {envio === 0 ? "Gratis" : euros(envio)}
                  </span>
                </div>

                <div className="mt-5">
                  {envio === 0 ? (
                    <p className="rounded-xl bg-olive/10 px-3 py-2.5 text-xs text-olive">
                      ¡Genial! Tu pedido tiene envío gratis.
                    </p>
                  ) : (
                    <div>
                      <p className="text-xs text-muted">
                        Te faltan <span className="font-semibold text-ink">{euros(faltan)}</span>{" "}
                        para el envío gratis.
                      </p>
                      <div
                        className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-deep"
                        role="progressbar"
                        aria-valuenow={Math.round(progreso)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Progreso hacia el envío gratis"
                      >
                        <div
                          className="h-full rounded-full bg-terracotta transition-all duration-500"
                          style={{ width: `${progreso}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
                  <span className="font-display text-lg text-ink">Total</span>
                  <span className="font-display text-xl text-ink">{euros(total)}</span>
                </div>
                <p className="mt-1 text-right text-xs text-muted">Impuestos incluidos</p>
              </div>

              <Link href="/checkout" className="btn-terracotta mt-6 w-full">
                Finalizar compra
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-center text-xs text-muted">
                Pago seguro · Tarjeta o PayPal · Demostración
              </p>
            </div>
          </aside>
        </div>
      </div>
      {bloqueSugerencias}
    </>
  );
}
