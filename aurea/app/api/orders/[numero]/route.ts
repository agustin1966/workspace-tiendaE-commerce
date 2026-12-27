import { NextRequest, NextResponse } from "next/server";
import { getOrderByNumero } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ numero: string }> }
) {
  const { numero } = await params;
  const order = getOrderByNumero(numero);
  if (!order) {
    return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
  }
  return NextResponse.json({ order });
}
