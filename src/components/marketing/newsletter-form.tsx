"use client";

import { useState, type FormEvent } from "react";
import { font } from "@/design/tokens";

/**
 * UI only — todavía no se decide proveedor de email para el newsletter
 * (Resend ya está integrado para booking; falta decidir si el newsletter
 * usa lo mismo o un ESP de marketing tipo Mailchimp/Brevo). Submitting
 * solo confirma localmente, a propósito, hasta esa decisión.
 */
export function NewsletterForm({
  borderColor,
  textColor,
  placeholder = "Tu email",
  submitLabel = "Suscribirme",
  sentLabel = "Listo",
}: {
  borderColor: string;
  textColor: string;
  placeholder?: string;
  submitLabel?: string;
  sentLabel?: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", borderBottom: `1px solid ${borderColor}` }}>
      <input
        type="email"
        required
        placeholder={placeholder}
        style={{
          flex: 1,
          minWidth: 0,
          background: "transparent",
          border: 0,
          padding: "10px 0",
          color: textColor,
          fontFamily: font.body,
          fontSize: 15,
          outline: "none",
        }}
      />
      <button
        type="submit"
        style={{
          background: "transparent",
          border: 0,
          color: textColor,
          fontFamily: font.nav,
          fontSize: 11,
          letterSpacing: ".2em",
          textTransform: "uppercase",
          cursor: "pointer",
          padding: "0 0 0 12px",
        }}
      >
        {sent ? sentLabel : submitLabel}
      </button>
    </form>
  );
}
