"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import {
  IconArrowRight,
  IconBag,
  IconCheck,
  IconLock,
  IconTruck,
} from "@/components/icons";
import { euros } from "@/lib/format";
import { calcularEnvio, COSTE_ENVIO_EXPRESS, COSTE_ENVIO_ESTANDAR, ENVIO_GRATIS_DESDE } from "@/lib/shipping";
import type { MetodoEnvio, MetodoPago } from "@/lib/shipping";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  pais: string;
}

const VACIO: FormData = {
  nombre: "",
  email: "",
  telefono: "",
  direccion: "",
  ciudad: "",
  codigoPostal: "",
  pais: "España",
};

export default function CheckoutPage() {
  const { items, ready, subtotal, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<FormData>(VACIO);
  const [envio, setEnvio] = useState<MetodoEnvio>("estandar");
  const [pago, setPago] = useState<MetodoPago>("tarjeta");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const costeEnvio = calcularEnvio(subtotal, envio);
  const total = subtotal + costeEnvio;

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validar(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (form.nombre.trim().length < 2) next.nombre = "Escribe tu nombre completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Introduce un email válido.";
    if (form.direccion.trim().length < 5) next.direccion = "Introduce una dirección completa.";
    if (form.ciudad.trim().length < 2) next.ciudad = "Introduce tu ciudad.";
    if (form.codigoPostal.trim().length < 3) next.codigoPostal = "Código postal no válido.";
    if (!form.pais.trim()) next.pais = "Introduce el país.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    if (!validar()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            nombre: form.nombre.trim(),
            email: form.email.trim(),
            telefono: form.telefono.trim(),
            direccion: form.direccion.trim(),
            ciudad: form.ciudad.trim(),
            codigoPostal: form.codigoPostal.trim(),
            pais: form.pais.trim(),
          },
          envio,
          pago,
          items: items.map((i) => ({ productId: i.productId, cantidad: i.cantidad })),
        }),
      });

      const data = (await res.json()) as { numero?: string; error?: string };

      if (!res.ok) {
        setServerError(data.error ?? "No se pudo completar el pedido. Inténtalo de nuevo.");
        setLoading(false);
        return;
      }

      clear();
      router.push(`/pedido/${data.numero}`);
    } catch {
      setServerError("No se pudo contactar con el servidor. Inténtalo de nuevo.");
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <div className="container-page flex min-h-[50vh] items-center justify-center py-20">
        <p className="text-sm text-muted">Preparando el checkout…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-deep text-terracotta">
          <IconBag className="h-7 w-7" />
        </span>
        <h1 className="mt-6 font-display text-3xl text-ink">No hay nada que pagar</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Tu carrito está vacío. Añade alguna pieza antes de finalizar la compra.
        </p>
        <Link href="/tienda" className="btn-primary mt-8">
          Volver a la tienda
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 lg:py-14">
      <header className="border-b border-line/70 pb-6">
        <p className="eyebrow">Casi listo</p>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Finalizar compra</h1>
      </header>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        {/* Datos */}
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl text-ink">Contacto</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="nombre" className="field-label">
                  Nombre completo *
                </label>
                <input
                  id="nombre"
                  type="text"
                  autoComplete="name"
                  value={form.nombre}
                  onChange={(e) => set("nombre", e.target.value)}
                  className="field-input"
                  placeholder="María García"
                />
                {errors.nombre && <p className="field-error">{errors.nombre}</p>}
              </div>
              <div>
                <label htmlFor="email" className="field-label">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  className="field-input"
                  placeholder="maria@email.com"
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="telefono" className="field-label">
                  Teléfono (opcional)
                </label>
                <input
                  id="telefono"
                  type="tel"
                  autoComplete="tel"
                  value={form.telefono}
                  onChange={(e) => set("telefono", e.target.value)}
                  className="field-input"
                  placeholder="+34 600 000 000"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink">Dirección de envío</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="direccion" className="field-label">
                  Dirección *
                </label>
                <input
                  id="direccion"
                  type="text"
                  autoComplete="street-address"
                  value={form.direccion}
                  onChange={(e) => set("direccion", e.target.value)}
                  className="field-input"
                  placeholder="Calle, número, piso, puerta"
                />
                {errors.direccion && <p className="field-error">{errors.direccion}</p>}
              </div>
              <div>
                <label htmlFor="ciudad" className="field-label">
                  Ciudad *
                </label>
                <input
                  id="ciudad"
                  type="text"
                  autoComplete="address-level2"
                  value={form.ciudad}
                  onChange={(e) => set("ciudad", e.target.value)}
                  className="field-input"
                  placeholder="Madrid"
                />
                {errors.ciudad && <p className="field-error">{errors.ciudad}</p>}
              </div>
              <div>
                <label htmlFor="codigoPostal" className="field-label">
                  Código postal *
                </label>
                <input
                  id="codigoPostal"
                  type="text"
                  autoComplete="postal-code"
                  value={form.codigoPostal}
                  onChange={(e) => set("codigoPostal", e.target.value)}
                  className="field-input"
                  placeholder="28001"
                />
                {errors.codigoPostal && (
                  <p className="field-error">{errors.codigoPostal}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="pais" className="field-label">
                  País *
                </label>
                <select
                  id="pais"
                  autoComplete="country-name"
                  value={form.pais}
                  onChange={(e) => set("pais", e.target.value)}
                  className="field-input"
                >
                  <option>España</option>
                  <option>Portugal</option>
                  <option>Andorra</option>
                  <option>Francia</option>
                  <option>Italia</option>
                  <option>Alemania</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink">Método de envío</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(["estandar", "express"] as const).map((metodo) => {
                const coste = metodo === "express" ? COSTE_ENVIO_EXPRESS : COSTE_ENVIO_ESTANDAR;
                const activo = envio === metodo;
                return (
                  <button
                    key={metodo}
                    type="button"
                    onClick={() => setEnvio(metodo)}
                    aria-pressed={activo}
                    className={`rounded-2xl border p-4 text-left transition-colors ${
                      activo
                        ? "border-ink bg-ink text-cream"
                        : "border-line bg-card hover:border-ink/40"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <IconTruck className="h-4 w-4" />
                        {metodo === "estandar" ? "Estándar" : "Express"}
                      </span>
                      <span className="text-sm font-semibold">
                        {metodo === "estandar" && subtotal >= ENVIO_GRATIS_DESDE
                          ? "Gratis"
                          : euros(coste)}
                      </span>
                    </span>
                    <span
                      className={`mt-1.5 block text-xs ${
                        activo ? "text-cream/70" : "text-muted"
                      }`}
                    >
                      {metodo === "estandar"
                        ? "24–72 h laborables · gratis desde 80 €"
                        : "24 h laborables en península"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink">Método de pago</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(["tarjeta", "paypal"] as const).map((metodo) => {
                const activo = pago === metodo;
                return (
                  <button
                    key={metodo}
                    type="button"
                    onClick={() => setPago(metodo)}
                    aria-pressed={activo}
                    className={`rounded-2xl border p-4 text-left transition-colors ${
                      activo
                        ? "border-ink bg-ink text-cream"
                        : "border-line bg-card hover:border-ink/40"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <IconLock className="h-4 w-4" />
                      {metodo === "tarjeta" ? "Tarjeta" : "PayPal"}
                    </span>
                    <span
                      className={`mt-1.5 block text-xs ${
                        activo ? "text-cream/70" : "text-muted"
                      }`}
                    >
                      {metodo === "tarjeta"
                        ? "Visa, Mastercard o Amex"
                        : "Pago con tu cuenta de PayPal"}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-muted">
              <IconLock className="h-3.5 w-3.5" />
              Pago de demostración: no se realizará ningún cargo real.
            </p>
          </section>
        </div>

        {/* Resumen */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-xl text-ink">Tu pedido</h2>

            <ul className="mt-4 divide-y divide-line/70">
              {items.map((item) => (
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
                <span className="font-medium text-ink">{euros(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Envío</span>
                <span className="font-medium text-ink">
                  {costeEnvio === 0 ? "Gratis" : euros(costeEnvio)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <span className="font-display text-lg text-ink">Total</span>
                <span className="font-display text-xl text-ink">{euros(total)}</span>
              </div>
              <p className="text-right text-xs text-muted">Impuestos incluidos</p>
            </div>

            {serverError && (
              <p
                className="mt-4 rounded-xl bg-terracotta/10 px-3 py-2.5 text-xs text-terracotta"
                role="alert"
              >
                {serverError}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-terracotta mt-5 w-full">
              {loading ? (
                "Procesando…"
              ) : (
                <>
                  <IconCheck className="h-4 w-4" />
                  Confirmar pedido · {euros(total)}
                </>
              )}
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
              <IconLock className="h-3.5 w-3.5" />
              Conexión segura · Tus datos no se comparten
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
