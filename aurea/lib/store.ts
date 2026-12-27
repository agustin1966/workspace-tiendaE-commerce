import { db } from "./db";
import type { Categoria, Order, Product } from "./types";
import {
  calcularEnvio,
  COSTE_ENVIO_ESTANDAR,
  COSTE_ENVIO_EXPRESS,
  ENVIO_GRATIS_DESDE,
  type MetodoEnvio,
  type MetodoPago,
} from "./shipping";

export { calcularEnvio, COSTE_ENVIO_ESTANDAR, COSTE_ENVIO_EXPRESS, ENVIO_GRATIS_DESDE };
export type { MetodoEnvio, MetodoPago };

type ProductRow = {
  id: number;
  slug: string;
  nombre: string;
  categoria: string;
  precio: number;
  precio_anterior: number | null;
  descripcion: string;
  detalles: string;
  stock: number;
  destacado: number;
  novedad: number;
  rating: number;
  reviews: number;
  imagen: string;
};

function mapProduct(row: ProductRow): Product {
  return {
    ...row,
    categoria: row.categoria as Categoria,
    precio_anterior: row.precio_anterior,
    detalles: JSON.parse(row.detalles) as string[],
    destacado: row.destacado === 1,
    novedad: row.novedad === 1,
  };
}

export interface ListOptions {
  categoria?: Categoria | "todo";
  q?: string;
  sort?: "relevancia" | "precio-asc" | "precio-desc" | "novedades";
  destacados?: boolean;
  limit?: number;
}

export function listProducts(opts: ListOptions = {}): Product[] {
  const where: string[] = [];
  const params: Record<string, string | number> = {};

  if (opts.categoria && opts.categoria !== "todo") {
    where.push("categoria = @categoria");
    params.categoria = opts.categoria;
  }
  if (opts.q) {
    where.push("(nombre LIKE @q OR descripcion LIKE @q)");
    params.q = `%${opts.q}%`;
  }
  if (opts.destacados) where.push("destacado = 1");

  let order = "destacado DESC, rating DESC, reviews DESC";
  if (opts.sort === "precio-asc") order = "precio ASC";
  else if (opts.sort === "precio-desc") order = "precio DESC";
  else if (opts.sort === "novedades") order = "novedad DESC, creado DESC";

  const sql = `SELECT * FROM products ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY ${order}`;
  const rows = db.prepare(sql).all(params) as ProductRow[];
  return rows.map(mapProduct);
}

export function getProductBySlug(slug: string): Product | null {
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug) as
    | ProductRow
    | undefined;
  return row ? mapProduct(row) : null;
}

export function getRelated(product: Product, limit = 4): Product[] {
  const rows = db
    .prepare(
      "SELECT * FROM products WHERE slug != ? ORDER BY (categoria = ?) DESC, rating DESC LIMIT ?"
    )
    .all(product.slug, product.categoria, limit) as ProductRow[];
  return rows.map(mapProduct);
}

export function countProducts(): number {
  const row = db.prepare("SELECT COUNT(*) AS n FROM products").get() as { n: number };
  return row.n;
}

export function countByCategoria(): Record<string, number> {
  const rows = db
    .prepare("SELECT categoria, COUNT(*) AS total FROM products GROUP BY categoria")
    .all() as { categoria: string; total: number }[];
  return Object.fromEntries(rows.map((r) => [r.categoria, r.total]));
}

export class OrderError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export interface OrderInput {
  customer: {
    nombre: string;
    email: string;
    telefono?: string;
    direccion: string;
    ciudad: string;
    codigoPostal: string;
    pais: string;
  };
  envio: MetodoEnvio;
  pago: MetodoPago;
  items: { productId: number; cantidad: number }[];
}

function generarNumero(): string {
  const base36 = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AUR-${base36}${rand}`;
}

export function createOrder(input: OrderInput): Order {
  const { customer, envio, pago, items } = input;

  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new OrderError("El pedido no contiene productos.", 400);
  }
  if (envio !== "estandar" && envio !== "express") {
    throw new OrderError("Método de envío no válido.", 400);
  }
  if (pago !== "tarjeta" && pago !== "paypal") {
    throw new OrderError("Método de pago no válido.", 400);
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email ?? "");
  if (!emailOk) throw new OrderError("El email no es válido.", 400);

  const crear = db.transaction(() => {
    const lineas: { product: Product; cantidad: number }[] = [];

    for (const item of items) {
      const cantidad = Math.floor(Number(item.cantidad));
      if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 99) {
        throw new OrderError("Cantidad no válida en el pedido.", 400);
      }
      const row = db.prepare("SELECT * FROM products WHERE id = ?").get(item.productId) as
        | ProductRow
        | undefined;
      if (!row) throw new OrderError("Producto no encontrado.", 400);
      const product = mapProduct(row);
      if (product.stock < cantidad) {
        throw new OrderError(
          `Stock insuficiente de ${product.nombre}. Quedan ${product.stock} unidades.`,
          409
        );
      }
      lineas.push({ product, cantidad });
    }

    const subtotal = lineas.reduce((acc, l) => acc + l.product.precio * l.cantidad, 0);
    const costeEnvio = calcularEnvio(subtotal, envio);
    const total = subtotal + costeEnvio;

    const numero = generarNumero();
    const creado = Date.now();
    const result = db
      .prepare(
        `INSERT INTO orders
          (numero, nombre, email, telefono, direccion, ciudad, codigo_postal, pais,
           envio, pago, subtotal, coste_envio, total, estado, creado)
        VALUES
          (@numero, @nombre, @email, @telefono, @direccion, @ciudad, @codigo_postal, @pais,
           @envio, @pago, @subtotal, @coste_envio, @total, 'confirmado', @creado)`
      )
      .run({
        numero,
        nombre: customer.nombre.trim(),
        email: customer.email.trim().toLowerCase(),
        telefono: (customer.telefono ?? "").trim(),
        direccion: customer.direccion.trim(),
        ciudad: customer.ciudad.trim(),
        codigo_postal: customer.codigoPostal.trim(),
        pais: customer.pais.trim(),
        envio,
        pago,
        subtotal,
        coste_envio: costeEnvio,
        total,
        creado,
      });

    const orderId = Number(result.lastInsertRowid);
    const insertItem = db.prepare(
      `INSERT INTO order_items (order_id, product_id, slug, nombre, imagen, precio, cantidad)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    const updateStock = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ?");

    for (const { product, cantidad } of lineas) {
      insertItem.run(orderId, product.id, product.slug, product.nombre, product.imagen, product.precio, cantidad);
      updateStock.run(cantidad, product.id);
    }

    const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId) as Omit<Order, "items">;
    const itemsDb = db
      .prepare("SELECT slug, nombre, imagen, precio, cantidad FROM order_items WHERE order_id = ?")
      .all(orderId) as Order["items"];

    return { ...order, items: itemsDb };
  });

  return crear();
}

export function getOrderByNumero(numero: string): Order | null {
  const order = db.prepare("SELECT * FROM orders WHERE numero = ?").get(numero) as
    | Omit<Order, "items">
    | undefined;
  if (!order) return null;
  const items = db
    .prepare("SELECT slug, nombre, imagen, precio, cantidad FROM order_items WHERE order_id = ?")
    .all(order.id) as Order["items"];
  return { ...order, items };
}

export function subscribeNewsletter(email: string): { ok: true; repetido: boolean } {
  const limpio = email.trim().toLowerCase();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio);
  if (!emailOk) throw new OrderError("El email no es válido.", 400);
  try {
    db.prepare("INSERT INTO newsletter (email, creado) VALUES (?, ?)").run(limpio, Date.now());
    return { ok: true, repetido: false };
  } catch {
    return { ok: true, repetido: true };
  }
}
