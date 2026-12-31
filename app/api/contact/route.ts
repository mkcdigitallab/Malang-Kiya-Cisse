import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().optional().default(""),
  lang: z.enum(["fr", "en"]).optional().default("fr")
});

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    const english = request.headers.get("accept-language")?.toLowerCase().startsWith("en");
    return NextResponse.json({ message: english ? "The submitted content is invalid." : "Le contenu envoyé est invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const lang = (payload && typeof payload === "object" && "lang" in payload && payload.lang === "en") ? "en" : "fr";
    return NextResponse.json({ message: lang === "en" ? "Please check the name, email and message fields." : "Vérifiez les champs : nom, email et message." }, { status: 400 });
  }

  const { lang } = parsed.data;
  const localizedMessage = (fr: string, en: string) => lang === "en" ? en : fr;

  // Champ piège : les robots le remplissent souvent. On ne traite pas le message.
  if (parsed.data.website.length > 0) {
    return NextResponse.json({ message: localizedMessage("Message reçu.", "Message received.") }, { status: 200 });
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = rateLimit.get(ip);

  if (current && current.resetAt > now && current.count >= MAX_REQUESTS) {
    return NextResponse.json({ message: localizedMessage("Trop de tentatives. Réessayez dans quelques minutes.", "Too many attempts. Please try again in a few minutes.") }, { status: 429 });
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
      { message: localizedMessage("L’envoi email n’est pas configuré. Contactez-moi directement à papac8443@gmail.com.", "Email delivery is not configured. Please contact me directly at papac8443@gmail.com.") },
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
      subject: lang === "en" ? `Portfolio — new message from ${name}` : `Portfolio — nouveau message de ${name}`,
      text: lang === "en" ? `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}` : `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`
    }),
    cache: "no-store"
  });

  if (!emailResponse.ok) {
    return NextResponse.json({ message: localizedMessage("Le service email n’a pas accepté le message. Réessayez plus tard.", "The email service could not accept your message. Please try again later.") }, { status: 502 });
  }

  return NextResponse.json({ message: localizedMessage("Message envoyé. Merci pour votre contact.", "Message sent. Thank you for reaching out.") }, { status: 200 });
}
