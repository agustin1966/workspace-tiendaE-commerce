import { NextResponse } from "next/server";
import { CATEGORIAS } from "@/lib/types";
import { db } from "@/lib/db";

export async function GET() {
  const counts = db
    .prepare("SELECT categoria, COUNT(*) AS total FROM products GROUP BY categoria")
    .all() as { categoria: string; total: number }[];

  const categories = CATEGORIAS.map((c) => ({
    ...c,
    total: counts.find((x) => x.categoria === c.slug)?.total ?? 0,
  }));

  return NextResponse.json({ categories });
}
