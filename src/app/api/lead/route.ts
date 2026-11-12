// Receives an offer request from the contact form and forwards it to Telegram.
// Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the environment; without them the request is refused,
// so the form tells the visitor it was not sent instead of pretending it was.
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad request" }, { status: 400 });
  }
  if (clip(body.website, 10)) return Response.json({ ok: true }); // honeypot: bots fill it, people never see it

  const name = clip(body.name, 80);
  const phone = clip(body.phone, 30);
  if (!name || phone.replace(/\D/g, "").length < 6) return Response.json({ error: "invalid" }, { status: 422 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return Response.json({ error: "not configured" }, { status: 503 });

  const text = [
    "Cerere nouă de pe site",
    `Nume: ${name}`,
    `Telefon: ${phone}`,
    clip(body.kind, 40) && `Spațiu: ${clip(body.kind, 40)}`,
    clip(body.model, 80) && `Model: ${clip(body.model, 80)}`,
    clip(body.message, 1500) && `Mesaj: ${clip(body.message, 1500)}`,
    `Limba: ${clip(body.lang, 2)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  return r.ok ? Response.json({ ok: true }) : Response.json({ error: "delivery failed" }, { status: 502 });
}
