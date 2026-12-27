import { NextRequest, NextResponse } from "next/server";
import { subscribeNewsletter, OrderError } from "@/lib/store";

export async function POST(req: NextRequest) {
  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de la petición no válido." }, { status: 400 });
  }

  try {
    const result = subscribeNewsletter(String(body.email ?? ""));
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    if (err instanceof OrderError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error(err);
    return NextResponse.json({ error: "No se pudo suscribir el email." }, { status: 500 });
  }
}
