import Link from "next/link";
import { listProducts } from "@/lib/store";
import { CATEGORIAS, type Categoria } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { ShopSearch, SortSelect } from "@/components/shop-controls";
import { IconClose } from "@/components/icons";

const CATEGORIAS_VALIDAS: Categoria[] = ["ceramica", "textil", "iluminacion", "decoracion"];
const SORTS_VALIDOS = ["relevancia", "novedades", "precio-asc", "precio-desc"];

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ categoria?: string; q?: string; sort?: string }>;

export default async function TiendaPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const categoriaParam = typeof sp.categoria === "string" ? sp.categoria : "";
  const categoria: Categoria | "todo" = CATEGORIAS_VALIDAS.includes(categoriaParam as Categoria)
    ? (categoriaParam as Categoria)
    : "todo";
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const sort = SORTS_VALIDOS.includes(String(sp.sort))
    ? (String(sp.sort) as "relevancia" | "novedades" | "precio-asc" | "precio-desc")
    : "relevancia";

  const products = listProducts({ categoria, q: q || undefined, sort });
  const categoriaActual = CATEGORIAS.find((c) => c.slug === categoria);

  const titulo = q
    ? `Resultados para “${q}”`
    : categoriaActual
      ? categoriaActual.nombre
      : "Todos los objetos";

  const descripcion = q
    ? `${products.length} ${products.length === 1 ? "resultado" : "resultados"} en la tienda.`
    : categoriaActual?.descripcion ??
      "Cerámica, textil, iluminación y decoración hechas a mano para tu casa.";

  return (
    <div className="container-page py-10 lg:py-14">
      <header className="flex flex-col gap-6 border-b border-line/70 pb-8">
        <div>
          <p className="eyebrow">Tienda</p>
          <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{titulo}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{descripcion}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/tienda"
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                categoria === "todo"
                  ? "bg-ink text-cream"
                  : "border border-line bg-white/50 text-ink-soft hover:border-ink/40"
              }`}
            >
              Todo
            </Link>
            {CATEGORIAS.map((cat) => (
              <Link
                key={cat.slug}
                href={`/tienda?categoria=${cat.slug}`}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  categoria === cat.slug
                    ? "bg-ink text-cream"
                    : "border border-line bg-white/50 text-ink-soft hover:border-ink/40"
                }`}
              >
                {cat.nombre}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <ShopSearch key={q} initial={q} />
            <SortSelect value={sort} categoria={categoria} q={q} />
          </div>
        </div>

        {q && (
          <div className="flex items-center gap-3 text-sm text-muted">
            <span>
              {products.length} {products.length === 1 ? "resultado" : "resultados"}
            </span>
            <Link
              href="/tienda"
              className="inline-flex items-center gap-1 text-ink-soft underline underline-offset-4 decoration-line hover:text-terracotta"
            >
              <IconClose className="h-3.5 w-3.5" />
              Limpiar búsqueda
            </Link>
          </div>
        )}
      </header>

      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center rounded-3xl border border-dashed border-line bg-cream-deep/40 px-6 py-20 text-center">
          <p className="font-display text-2xl text-ink">No encontramos nada con ese criterio</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Prueba con otra palabra o explora todas las categorías de la tienda.
          </p>
          <Link href="/tienda" className="btn-primary mt-8">
            Ver toda la tienda
          </Link>
        </div>
      )}
    </div>
  );
}
