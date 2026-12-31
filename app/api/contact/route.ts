import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().optional().default("")
});

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Le contenu envoyé est invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ message: "Vérifie les champs : nom, email et message." }, { status: 400 });
  }

  // Champ piège : les robots le remplissent souvent. On ne traite pas le message.
  if (parsed.data.website.length > 0) {
    return NextResponse.json({ message: "Message reçu." }, { status: 200 });
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = rateLimit.get(ip);

  if (current && current.resetAt > now && current.count >= MAX_REQUESTS) {
    return NextResponse.json({ message: "Trop de tentatives. Réessaie dans quelques minutes." }, { status: 429 });
  }

  if (!current || current.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    current.count += 1;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return NextResponse.json(
      { message: "Le formulaire est prêt, mais l’envoi email n’est pas encore configuré. Contacte-moi directement par email." },
      { status: 503 }
    );
  }

  const { name, email, message } = parsed.data;
  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: email,
      subject: `Portfolio — nouveau message de ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`
    }),
    cache: "no-store"
  });

  if (!emailResponse.ok) {
    return NextResponse.json({ message: "Le service email n’a pas accepté le message. Réessaie plus tard." }, { status: 502 });
  }

  return NextResponse.json({ message: "Message envoyé. Merci pour ton contact." }, { status: 200 });
}
