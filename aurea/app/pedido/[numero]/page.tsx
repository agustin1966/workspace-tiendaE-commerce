import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByNumero } from "@/lib/store";
import { euros, fechaLegible } from "@/lib/format";
import { ETIQUETAS_ENVIO, ETIQUETAS_PAGO } from "@/lib/shipping";
import type { MetodoEnvio, MetodoPago } from "@/lib/shipping";
import { IconArrowRight, IconCheck, IconPackage, IconPin } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function PedidoPage({
  params,
}: {
  params: Promise<{ numero: string }>;
}) {
  const { numero } = await params;
  const order = getOrderByNumero(numero);
  if (!order) notFound();

  return (
    <div className="container-page max-w-4xl py-14 lg:py-20">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-olive/15 text-olive">
          <IconCheck className="h-8 w-8" />
        </span>
        <p className="eyebrow mt-6">Pedido confirmado</p>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          ¡Gracias, {order.nombre.split(" ")[0]}!
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          Tu pedido <span className="font-semibold text-ink">{order.numero}</span> ya está
          en marcha. Hemos enviado la confirmación a{" "}
          <span className="font-medium text-ink">{order.email}</span>.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Resumen */}
        <div className="card p-6">
          <h2 className="font-display text-xl text-ink">Resumen del pedido</h2>
          <ul className="mt-4 divide-y divide-line/70">
            {order.items.map((item) => (
              <li key={item.slug} className="flex items-center gap-3 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className="h-16 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{item.nombre}</p>
                  <p className="text-xs text-muted">
                    {item.cantidad} × {euros(item.precio)}
                  </p>
                </div>
                <span className="text-sm font-medium text-ink">
                  {euros(item.precio * item.cantidad)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium text-ink">{euros(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Envío</span>
              <span className="font-medium text-ink">
                {order.coste_envio === 0 ? "Gratis" : euros(order.coste_envio)}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <span className="font-display text-lg text-ink">Total</span>
              <span className="font-display text-xl text-ink">{euros(order.total)}</span>
            </div>
            <p className="text-right text-xs text-muted">Impuestos incluidos</p>
          </div>
        </div>

        {/* Datos */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl text-ink">Envío</h2>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex gap-2.5 text-ink-soft">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  {order.direccion}
                  <br />
                  {order.codigo_postal} {order.ciudad}, {order.pais}
                </span>
              </p>
              <p className="flex gap-2.5 text-muted">
                <IconPackage className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                {ETIQUETAS_ENVIO[order.envio as MetodoEnvio]}
              </p>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl text-ink">Pago</h2>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex justify-between">
                <span className="text-muted">Método</span>
                <span className="font-medium text-ink">
                  {ETIQUETAS_PAGO[order.pago as MetodoPago]}
                </span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted">Fecha</span>
                <span className="font-medium text-ink">{fechaLegible(order.creado)}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted">Estado</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-olive">
                  <IconCheck className="h-3.5 w-3.5" />
                  Confirmado
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-line pt-10 sm:flex-row">
        <Link href="/tienda" className="btn-primary">
          Seguir comprando
          <IconArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="text-sm text-muted underline-offset-4 transition-colors hover:text-terracotta hover:underline"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
