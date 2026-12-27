import Link from "next/link";
import { listProducts, countByCategoria } from "@/lib/store";
import { CATEGORIAS } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import {
  IconArrowRight,
  IconLeaf,
  IconRotate,
  IconTruck,
} from "@/components/icons";

const IMAGEN_CATEGORIA: Record<string, string> = {
  ceramica: "/products/jarron-atlas.svg",
  textil: "/products/manta-amanecer.svg",
  iluminacion: "/products/lampara-nordica.svg",
  decoracion: "/products/cesta-raquel.svg",
};

export const dynamic = "force-dynamic";

export default function HomePage() {
  const destacados = listProducts({ destacados: true }).slice(0, 4);
  const novedades = listProducts({ sort: "novedades" }).slice(0, 3);
  const total = listProducts().length;
  const counts = countByCategoria();

  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="animate-fade-up">
          <p className="eyebrow">Nueva colección · Invierno 2026</p>
          <h1 className="mt-5 font-display text-[44px] leading-[1.05] text-ink sm:text-6xl">
            Objetos que
            <br />
            <span className="italic text-terracotta">hacen hogar</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            Cerámica, textil y luz hechos a mano en pequeños talleres.
            Piezas con historia para una casa que se siente viva.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tienda" className="btn-primary">
              Explorar la tienda
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tienda?sort=novedades" className="btn-outline">
              Ver novedades
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
            <span>Hecho a mano</span>
            <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />
            <span>Envío 24–72 h</span>
            <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />
            <span>Devolución 30 días</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-t-[220px] rounded-b-3xl bg-cream-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/manta-amanecer.svg"
              alt="Manta Amanecer de AUREA"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-4 w-36 overflow-hidden rounded-2xl border-4 border-cream shadow-xl shadow-ink/10 sm:-left-8 sm:w-44">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/jarron-atlas.svg"
              alt="Jarrón Atlas de AUREA"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute -right-2 top-10 rounded-2xl bg-card/95 px-4 py-3 shadow-lg shadow-ink/10 backdrop-blur sm:right-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Hecho a mano
            </p>
            <p className="mt-0.5 font-display text-sm text-ink">en pequeños talleres</p>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="container-page py-14 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Colecciones</p>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
              Explora por categoría
            </h2>
          </div>
          <Link
            href="/tienda"
            className="hidden items-center gap-2 text-sm text-ink-soft transition-colors hover:text-terracotta sm:flex"
          >
            Ver los {total} productos
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {CATEGORIAS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/tienda?categoria=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-cream-deep"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMAGEN_CATEGORIA[cat.slug]}
                alt={cat.nombre}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-lg text-cream">{cat.nombre}</p>
                <p className="text-xs text-cream/80">
                  {counts[cat.slug] ?? 0} {(counts[cat.slug] ?? 0) === 1 ? "pieza" : "piezas"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Más deseados */}
      <section className="container-page py-14 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Favoritos</p>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
              Los más deseados
            </h2>
          </div>
          <Link
            href="/tienda"
            className="hidden items-center gap-2 text-sm text-ink-soft transition-colors hover:text-terracotta sm:flex"
          >
            Ver todo
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {destacados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Banner editorial */}
      <section className="mt-6 bg-ink text-cream">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div className="order-2 lg:order-1">
            <p className="eyebrow text-terracotta">Manifiesto</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              El ritual de lo cotidiano
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
              Creemos en los objetos que se usan a diario y mejoran con el uso.
              Por eso trabajamos con talleres que tornean, tejen y esmaltan a
              mano, en pequeños lotes y sin prisa.
            </p>
            <Link
              href="/tienda"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
            >
              Descubre la colección
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/jarron-duna.svg"
              alt="Jarrón Duna"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/vela-indigo.svg"
              alt="Vela Índigo"
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Novedades */}
      <section className="container-page py-14 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Recién llegados</p>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
              Novedades
            </h2>
          </div>
          <Link
            href="/tienda?sort=novedades"
            className="hidden items-center gap-2 text-sm text-ink-soft transition-colors hover:text-terracotta sm:flex"
          >
            Ver todas
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {novedades.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Por qué AUREA */}
      <section className="border-y border-line/70 bg-cream-deep/50">
        <div className="container-page grid gap-10 py-14 sm:grid-cols-3">
          <div className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-terracotta">
              <IconTruck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg text-ink">Envío gratis</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                En pedidos a partir de 80 €. Entrega en 24–72 h laborables.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-terracotta">
              <IconRotate className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg text-ink">Devoluciones 30 días</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Si algo no encaja en tu casa, lo recogemos sin coste.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-terracotta">
              <IconLeaf className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg text-ink">Hecho a mano</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Talleres locales, materiales naturales y producción en pequeños lotes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
    </>
  );
}
