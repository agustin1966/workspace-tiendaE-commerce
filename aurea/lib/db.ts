import fs from "node:fs";
import path from "node:path";
import { DatabaseSync, StatementSync } from "node:sqlite";
import { productos } from "./seed-data";

const DB_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "aurea.db");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  precio INTEGER NOT NULL,
  precio_anterior INTEGER,
  descripcion TEXT NOT NULL,
  detalles TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  destacado INTEGER NOT NULL DEFAULT 0,
  novedad INTEGER NOT NULL DEFAULT 0,
  rating REAL NOT NULL DEFAULT 0,
  reviews INTEGER NOT NULL DEFAULT 0,
  imagen TEXT NOT NULL,
  creado INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  numero TEXT NOT NULL UNIQUE,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  telefono TEXT NOT NULL DEFAULT '',
  direccion TEXT NOT NULL,
  ciudad TEXT NOT NULL,
  codigo_postal TEXT NOT NULL,
  pais TEXT NOT NULL,
  envio TEXT NOT NULL,
  pago TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  coste_envio INTEGER NOT NULL,
  total INTEGER NOT NULL,
  estado TEXT NOT NULL DEFAULT 'confirmado',
  creado INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL,
  slug TEXT NOT NULL,
  nombre TEXT NOT NULL,
  imagen TEXT NOT NULL,
  precio INTEGER NOT NULL,
  cantidad INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS newsletter (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  creado INTEGER NOT NULL
);
`;

/**
 * Envoltorio sobre node:sqlite (Node 24) con la API que usa la app
 * (prepare/exec/pragma/transaction), equivalente a better-sqlite3.
 * Se usa node:sqlite en lugar de better-sqlite3 porque este último
 * compila código nativo en la instalación, no portable al despliegue.
 */
class SqliteDb {
  private raw: DatabaseSync;

  constructor(filePath: string) {
    this.raw = new DatabaseSync(filePath);
  }

  pragma(statement: string): void {
    this.raw.exec(`PRAGMA ${statement}`);
  }

  exec(sql: string): void {
    this.raw.exec(sql);
  }

  prepare(sql: string): StatementSync {
    return this.raw.prepare(sql);
  }

  transaction<T extends (...args: never[]) => unknown>(fn: T): T {
    return ((...args: never[]) => {
      this.raw.exec("BEGIN IMMEDIATE");
      try {
        const result = fn(...args);
        this.raw.exec("COMMIT");
        return result;
      } catch (err) {
        try {
          this.raw.exec("ROLLBACK");
        } catch {
          // ya no hay transacción activa
        }
        throw err;
      }
    }) as T;
  }
}

function abrirDb(): SqliteDb {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new SqliteDb(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(SCHEMA);

  const count = db.prepare("SELECT COUNT(*) AS n FROM products").get() as { n: number };
  if (count.n === 0) sembrar(db);
  return db;
}

function sembrar(db: SqliteDb) {
  const insert = db.prepare(`
    INSERT INTO products
      (slug, nombre, categoria, precio, precio_anterior, descripcion, detalles,
       stock, destacado, novedad, rating, reviews, imagen, creado)
    VALUES
      (@slug, @nombre, @categoria, @precio, @precio_anterior, @descripcion, @detalles,
       @stock, @destacado, @novedad, @rating, @reviews, @imagen, @creado)
  `);
  const base = Date.now();
  const tx = db.transaction(() => {
    productos.forEach((p, i) => {
      insert.run({
        ...p,
        detalles: JSON.stringify(p.detalles),
        destacado: p.destacado ? 1 : 0,
        novedad: p.novedad ? 1 : 0,
        precio_anterior: p.precio_anterior,
        // Los primeros de la lista son los más recientes
        creado: base - i * 60_000,
      });
    });
  });
  tx();
}

const globalForDb = globalThis as unknown as { __aureaDb?: SqliteDb };
export const db = globalForDb.__aureaDb ?? abrirDb();
if (process.env.NODE_ENV !== "production") globalForDb.__aureaDb = db;
