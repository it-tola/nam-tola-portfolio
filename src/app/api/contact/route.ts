import { NextResponse } from "next/server";
import { sendToTelegram } from "@/lib/telegram";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name ?? "").trim().slice(0, 80);
  const email = String(b.email ?? "").trim().slice(0, 120);
  const message = String(b.message ?? "").trim().slice(0, 2000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 5)
    return NextResponse.json({ error: "Check your name, email, and message." }, { status: 422 });
  try {
    const r = await sendToTelegram({ name, email, message });
    return NextResponse.json({ ok: true, mock: r.mock });
  } catch {
    return NextResponse.json({ error: "Could not send. Try again later." }, { status: 502 });
  }
}
