import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get("email") || "").trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "El email no tiene un formato válido." }, { status: 422 });
  }

  try {
    await query(
      `insert into newsletter_subscribers (email, is_active, subscribed_at, created_at, updated_at)
       values ($1, true, now(), now(), now())
       on conflict (email)
       do update set is_active = true, subscribed_at = now(), updated_at = now()`,
      [email],
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Unable to subscribe. Check DATABASE_URL." }, { status: 500 });
  }

  return NextResponse.json({ message: "Gracias por suscribirse. Pronto recibirá nuestras crónicas desde Korčula." });
}

