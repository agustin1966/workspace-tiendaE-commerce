import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Ayuda",
  description: "Envíos, devoluciones y cuidado de las piezas de AUREA.",
};

const FAQ = [
  {
    q: "¿Cuánto tarda mi pedido?",
    a: "Los envíos estándar llegan en 24–72 h laborables y los express en 24 h laborables en península. Preparamos cada pedido a mano en nuestro taller de Madrid, por lo que los pedidos hechos antes de las 15:00 salen el mismo día.",
  },
  {
    q: "¿Las piezas hechas a mano son exactamente iguales a las fotos?",
    a: "No exactamente, y esa es su gracia. Al ser piezas torneadas, tejidas o esmaltadas a mano, pueden presentar pequeñas variaciones de tono, forma o textura. Siempre dentro de la misma calidad y esencia de la colección.",
  },
  {
    q: "¿Puedo devolver un producto?",
    a: "Sí. Tienes 30 días desde la entrega para devolver cualquier pieza en su estado original y con su embalaje. La recogida a domicilio es gratuita en península; el reembolso se procesa en un plazo máximo de 7 días.",
  },
  {
    q: "¿Hacéis envíos a Canarias, Baleares o internacional?",
    a: "Enviamos a toda España, incluidos Canarias y Baleares, y a Portugal, Andorra, Francia, Italia y Alemania. Los plazos pueden variar ligeramente en islas y destinos internacionales.",
  },
  {
    q: "¿Los productos están disponibles todo el año?",
    a: "Trabajamos en pequeños lotes y muchas piezas se producen bajo demanda. Si algo está agotado, normalmente vuelve en 3–4 semanas. Puedes suscribirte a la newsletter para enterarte primero.",
  },
];

export default function AyudaPage() {
  return (
    <div className="container-page max-w-3xl py-14 lg:py-20">
      <header>
        <p className="eyebrow">Ayuda</p>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          Envíos, devoluciones y cuidados
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Todo lo que necesitas saber antes y después de comprar en AUREA. Si
          tienes cualquier otra duda, escríbenos a{" "}
          <a href="mailto:hola@aurea.es" className="text-terracotta underline underline-offset-4">
            hola@aurea.es
          </a>
          .
        </p>
      </header>

      <section id="envios" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-2xl text-ink">Envíos</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            <strong className="text-ink">Envío estándar:</strong> 4,90 €, gratuito en
            pedidos superiores a 80 €. Entrega estimada en 24–72 h laborables.
          </p>
          <p>
            <strong className="text-ink">Envío express:</strong> 9,90 €, entrega en 24 h
            laborables en península.
          </p>
          <p>
            Realizamos envíos a toda España (incluidas Baleares y Canarias) y a
            Portugal, Andorra, Francia, Italia y Alemania. Los plazos pueden variar
            ligeramente en islas y destinos internacionales.
          </p>
          <p>
            Todos los pedidos se preparan con materiales de embalaje reciclados y
            reciclables. Recibirás un correo con el número de seguimiento en cuanto
            el pedido salga del taller.
          </p>
        </div>
      </section>

      <section id="devoluciones" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-2xl text-ink">Devoluciones</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Tienes 30 días naturales desde la entrega para devolver cualquier
            pieza. Solo tienes que escribirnos a hola@aurea.es con tu número de
            pedido y organizamos la recogida a domicilio sin coste en península.
          </p>
          <p>
            La pieza debe estar en su estado original y, a ser posible, en su
            embalaje. Una vez recibida, procesamos el reembolso en un plazo máximo
            de 7 días hábiles.
          </p>
          <p>
            Las piezas personalizadas o hechas bajo pedido no admiten devolución,
            salvo defecto de fabricación.
          </p>
        </div>
      </section>

      <section id="cuidado" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-2xl text-ink">Cuidado de las piezas</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            <strong className="text-ink">Cerámica:</strong> lava a mano con agua
            tibia y jabón neutro. Evita cambios bruscos de temperatura y no uses
            estropajos abrasivos sobre el esmalte.
          </p>
          <p>
            <strong className="text-ink">Textil:</strong> lana y algodón se lavan a
            máquina a 30 °C con ciclo delicado, o en seco. Seca a la sombra y
            plancha a temperatura baja por el revés.
          </p>
          <p>
            <strong className="text-ink">Iluminación:</strong> limpia con un paño
            seco. Usa bombillas LED de máx. 40 W para proteger pantallas y
            portalámparas.
          </p>
        </div>
      </section>

      <section id="faq" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-2xl text-ink">Preguntas frecuentes</h2>
        <div className="mt-4 border-t border-line">
          {FAQ.map((item) => (
            <details key={item.q} className="border-b border-line py-1">
              <summary className="flex items-center justify-between gap-4 py-4 text-sm font-medium text-ink">
                {item.q}
                <span className="text-muted" aria-hidden>
                  +
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-3xl border border-line/70 bg-card p-8 text-center">
        <h2 className="font-display text-2xl text-ink">¿Hablamos?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Nuestro equipo responde en menos de 24 h laborables. Escríbenos por email
          o ven a vernos al taller de Madrid.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="mailto:hola@aurea.es" className="btn-primary">
            Escribir un email
            <IconArrowRight className="h-4 w-4" />
          </a>
          <Link href="/tienda" className="text-sm text-muted underline-offset-4 hover:text-terracotta hover:underline">
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
