"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const { t, lang } = useLanguage();
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, lang }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message ?? t("form.failed"));
      form.reset();
      setState("success");
      setMessage(result.message ?? t("form.success"));
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : t("form.unexpected"));
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        {t("form.name")}
        <input name="name" autoComplete="name" minLength={2} maxLength={80} required placeholder={t("form.namePlaceholder")} />
      </label>
      <label>
        {t("form.email")}
        <input name="email" type="email" autoComplete="email" maxLength={254} required placeholder={t("form.emailPlaceholder")} />
      </label>
      <label>
        {t("form.message")}
        <textarea name="message" minLength={10} maxLength={3000} required placeholder={t("form.messagePlaceholder")} />
      </label>
      <label className="honeypot" aria-hidden="true">
        {t("form.website")}
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="button-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? <><LoaderCircle size={15} className="spin" /> {t("form.sending")}</> : <>{t("form.submit")} <ArrowUpRight size={15} /></>}
      </button>
      <p className="form-status" data-state={state} aria-live="polite">{message}</p>
    </form>
  );
}
