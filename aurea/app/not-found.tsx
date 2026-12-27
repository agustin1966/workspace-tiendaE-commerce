import Link from "next/link";
import { IconArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
        Esta página se ha perdido por el taller
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        La página que buscas no existe o ha cambiado de sitio. Vuelve a la tienda
        y sigue mirando piezas.
      </p>
      <Link href="/tienda" className="btn-primary mt-8">
        Volver a la tienda
        <IconArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
