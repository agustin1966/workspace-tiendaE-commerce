import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelated } from "@/lib/store";
import { CATEGORIAS, type Categoria } from "@/lib/types";
import { euros } from "@/lib/format";
import { AddToCartPanel } from "@/components/add-to-cart-panel";
import { RatingStars } from "@/components/rating-stars";
import { ProductCard } from "@/components/product-card";
import { IconChevronDown, IconTruck } from "@/components/icons";

const MATERIALES: Record<Categoria, string> = {
  ceramica:
    "Gres de alta temperatura esmaltado a mano, sin plomo ni cadmio. Lava las piezas a mano con agua tibia y evita cambios bruscos de temperatura para conservar el esmalte.",
  textil:
    "Fibras naturales de origen responsable, teñidas en pequeños lotes. Lava a máquina a 30 °C con un ciclo delicado o limpia en seco; secado a la sombra.",
  iluminacion:
    "Cerámica, lino y componentes eléctricos certificados CE. Limpia con un paño seco y usa bombillas LED de máx. 40 W para alargar la vida de la pantalla.",
  decoracion:
    "Materiales naturales seleccionados, acabados a mano. Cada pieza puede presentar pequeñas variaciones de tono y forma: son parte de su historia.",
};

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Producto no encontrado" };
  return {
    title: product.nombre,
    description: product.descripcion,
  };
}

export default async function ProductoPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const categoria = CATEGORIAS.find((c) => c.slug === product.categoria);
  const relacionados = getRelated(product, 4);
  const descuento =
    product.precio_anterior && product.precio_anterior > product.precio
      ? Math.round((1 - product.precio / product.precio_anterior) * 100)
      : 0;

  return (
    <div className="container-page py-10 lg:py-14">
      <nav className="flex flex-wrap items-center gap-2 text-xs text-muted" aria-label="Miga de pan">
        <Link href="/tienda" className="transition-colors hover:text-terracotta">
          Tienda
        </Link>
        <span aria-hidden>/</span>
        <Link
          href={`/tienda?categoria=${product.categoria}`}
          className="transition-colors hover:text-terracotta"
        >
          {categoria?.nombre}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink-soft">{product.nombre}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Imagen */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl bg-cream-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imagen}
              alt={product.nombre}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {product.novedad && (
                <span className="rounded-full bg-olive px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  Nuevo
                </span>
              )}
              {descuento > 0 && (
                <span className="rounded-full bg-terracotta px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  −{descuento} %
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Información */}
        <div className="lg:py-2">
          <p className="eyebrow">{categoria?.nombre}</p>
          <h1 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {product.nombre}
          </h1>

          <div className="mt-4">
            <RatingStars rating={product.rating} reviews={product.reviews} size="md" />
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-3xl text-ink">{euros(product.precio)}</span>
            {product.precio_anterior && (
              <span className="text-lg text-muted line-through">
                {euros(product.precio_anterior)}
              </span>
            )}
            {descuento > 0 && (
              <span className="rounded-full bg-terracotta/10 px-2.5 py-1 text-xs font-semibold text-terracotta">
                Ahorras {euros(product.precio_anterior! - product.precio)}
              </span>
            )}
          </div>

          <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">
            {product.descripcion}
          </p>

          <div className="mt-8">
            <AddToCartPanel product={product} />
          </div>

          <div className="mt-10 border-t border-line">
            <details className="border-b border-line py-1" open>
              <summary className="flex items-center justify-between py-4 text-sm font-medium text-ink">
                Detalles del producto
                <IconChevronDown className="h-4 w-4 text-muted transition-transform [details[open]_&]:rotate-180" />
              </summary>
              <ul className="space-y-2 pb-5 text-sm leading-relaxed text-muted">
                {product.detalles.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracotta" />
                    {d}
                  </li>
                ))}
              </ul>
            </details>

            <details className="border-b border-line py-1">
              <summary className="flex items-center justify-between py-4 text-sm font-medium text-ink">
                Materiales y cuidados
                <IconChevronDown className="h-4 w-4 text-muted transition-transform [details[open]_&]:rotate-180" />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted">
                {MATERIALES[product.categoria]}
              </p>
            </details>

            <details className="border-b border-line py-1">
              <summary className="flex items-center justify-between py-4 text-sm font-medium text-ink">
                Envíos y devoluciones
                <IconChevronDown className="h-4 w-4 text-muted transition-transform [details[open]_&]:rotate-180" />
              </summary>
              <div className="space-y-2 pb-5 text-sm leading-relaxed text-muted">
                <p className="flex gap-2.5">
                  <IconTruck className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                  Envío estándar 4,90 € · gratis a partir de 80 € · entrega en 24–72 h
                  laborables.
                </p>
                <p className="flex gap-2.5">
                  <IconTruck className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                  Envío express 9,90 € · entrega en 24 h laborables en península.
                </p>
                <p>
                  Tienes 30 días para devolver cualquier pieza en su estado original.
                  Las piezas hechas a mano pueden variar ligeramente de las fotografías.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            También te puede gustar
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {relacionados.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
