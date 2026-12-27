import { NextRequest, NextResponse } from "next/server";
import { createOrder, OrderError } from "@/lib/store";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de la petición no válido." }, { status: 400 });
  }

  try {
    const order = createOrder(body as Parameters<typeof createOrder>[0]);
    return NextResponse.json(
      {
        numero: order.numero,
        total: order.total,
        subtotal: order.subtotal,
        coste_envio: order.coste_envio,
        estado: order.estado,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof OrderError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error(err);
    return NextResponse.json({ error: "No se pudo crear el pedido." }, { status: 500 });
  }
}
