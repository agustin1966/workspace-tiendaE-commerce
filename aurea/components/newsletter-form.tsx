"use client";

import { useState } from "react";
import { IconArrowRight } from "./icons";

export function NewsletterForm({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { error?: string; repetido?: boolean };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "No pudimos suscribirte. Inténtalo de nuevo.");
        return;
      }
      setStatus("success");
      setEmail("");
      setMessage(
        data.repetido
          ? "Este correo ya forma parte del club. ¡Gracias por seguir ahí!"
          : "¡Bienvenido al club! Te enviaremos un 10 % de descuento."
      );
    } catch {
      setStatus("error");
      setMessage("No pudimos suscribirte. Inténtalo de nuevo.");
    }
  }

  const inputClasses = dark
    ? "w-full rounded-full border border-cream/25 bg-cream/10 px-5 py-3 text-sm text-cream outline-none transition placeholder:text-cream/50 focus:border-cream/60 focus:bg-cream/15"
    : "w-full rounded-full border border-line bg-white/70 px-5 py-3 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-ink/40 focus:bg-white";

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          aria-label="Correo electrónico"
          className={inputClasses}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={
            dark
              ? "btn-primary shrink-0 bg-cream text-ink hover:bg-terracotta hover:text-white"
              : "btn-primary shrink-0"
          }
        >
          {status === "loading" ? "Enviando…" : "Suscribirme"}
          {status !== "loading" && <IconArrowRight className="h-4 w-4" />}
        </button>
      </div>
      {message && (
        <p
          className={`mt-3 text-xs ${status === "error" ? "text-terracotta" : dark ? "text-cream/80" : "text-olive"}`}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
