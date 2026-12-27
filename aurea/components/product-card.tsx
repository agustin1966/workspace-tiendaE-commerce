import Link from "next/link";
import type { Product } from "@/lib/types";
import { CATEGORIAS } from "@/lib/types";
import { euros } from "@/lib/format";
import { AddToCartButton } from "./add-to-cart-button";

export function ProductCard({ product }: { product: Product }) {
  const categoria = CATEGORIAS.find((c) => c.slug === product.categoria);
  const descuento =
    product.precio_anterior && product.precio_anterior > product.precio
      ? Math.round((1 - product.precio / product.precio_anterior) * 100)
      : 0;

  return (
    <article className="group flex flex-col">
      <Link
        href={`/producto/${product.slug}`}
        className="relative block overflow-hidden rounded-2xl bg-cream-deep"
        aria-label={`Ver ${product.nombre}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imagen}
          alt={product.nombre}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.novedad && (
            <span className="rounded-full bg-olive px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              Nuevo
            </span>
          )}
          {descuento > 0 && (
            <span className="rounded-full bg-terracotta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              −{descuento} %
            </span>
          )}
        </div>
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-end bg-ink/25 p-4">
            <span className="rounded-full bg-cream/95 px-3 py-1.5 text-xs font-semibold text-ink">
              Agotado
            </span>
          </div>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          {categoria?.nombre ?? product.categoria}
        </p>
        <h3 className="mt-1 font-display text-lg leading-snug text-ink">
          <Link
            href={`/producto/${product.slug}`}
            className="transition-colors hover:text-terracotta"
          >
            {product.nombre}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-[15px] font-semibold text-ink">
              {euros(product.precio)}
            </span>
            {product.precio_anterior && (
              <span className="text-sm text-muted line-through">
                {euros(product.precio_anterior)}
              </span>
            )}
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
