import { NextRequest, NextResponse } from "next/server";
import { listProducts } from "@/lib/store";
import type { Categoria } from "@/lib/types";

const categoriasValidas: Categoria[] = ["ceramica", "textil", "iluminacion", "decoracion"];

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const categoria = sp.get("categoria");
  const q = sp.get("q")?.slice(0, 80) || undefined;
  const sort = sp.get("sort");
  const destacados = sp.get("destacados") === "1";
  const limitRaw = Number(sp.get("limit"));

  const products = listProducts({
    categoria:
      categoria && categoriasValidas.includes(categoria as Categoria)
        ? (categoria as Categoria)
        : "todo",
    q,
    sort:
      sort === "precio-asc" || sort === "precio-desc" || sort === "novedades"
        ? sort
        : "relevancia",
    destacados: destacados || undefined,
  });

  const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? Math.floor(limitRaw) : products.length;
  return NextResponse.json({ products: products.slice(0, limit), total: products.length });
}
