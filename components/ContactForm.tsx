"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json() as { message?: string };

      if (!response.ok) throw new Error(result.message ?? "L’envoi a échoué. Réessaie plus tard.");
      form.reset();
      setState("success");
      setMessage(result.message ?? "Message envoyé. Merci pour ton contact.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Une erreur est survenue.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Ton nom
        <input name="name" autoComplete="name" minLength={2} maxLength={80} required placeholder="Nom et prénom" />
      </label>
      <label>
        Ton adresse email
        <input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="toi@exemple.com" />
      </label>
      <label>
        Ton message
        <textarea name="message" minLength={10} maxLength={3000} required placeholder="Parle-moi de ton projet ou de ton opportunité…" />
      </label>
      <label className="honeypot" aria-hidden="true">
        Ne pas remplir
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="button-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? <><LoaderCircle size={15} className="spin" /> Envoi en cours</> : <>Envoyer le message <ArrowUpRight size={15} /></>}
      </button>
      <p className="form-status" data-state={state} aria-live="polite">{message}</p>
    </form>
  );
}
