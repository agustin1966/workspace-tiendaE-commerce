export const ENVIO_GRATIS_DESDE = 8000; // céntimos
export const COSTE_ENVIO_ESTANDAR = 490;
export const COSTE_ENVIO_EXPRESS = 990;

export type MetodoEnvio = "estandar" | "express";
export type MetodoPago = "tarjeta" | "paypal";

export function calcularEnvio(subtotal: number, metodo: MetodoEnvio): number {
  if (metodo === "estandar" && subtotal >= ENVIO_GRATIS_DESDE) return 0;
  return metodo === "express" ? COSTE_ENVIO_EXPRESS : COSTE_ENVIO_ESTANDAR;
}

export const ETIQUETAS_ENVIO: Record<MetodoEnvio, string> = {
  estandar: "Envío estándar · 24–72 h laborables",
  express: "Envío express · 24 h laborables",
};

export const ETIQUETAS_PAGO: Record<MetodoPago, string> = {
  tarjeta: "Tarjeta de crédito/débito",
  paypal: "PayPal",
};
