"use client";

import { useState, type FormEvent } from "react";
import { color, font } from "@/design/tokens";
import { getShows } from "@/lib/shows";
import { siteConfig } from "@/content/site";
import { getWhatsAppCta } from "@/lib/contact";
import type { Locale } from "@/components/layout/nav-links";
import { ExampleBadge } from "@/components/ui/placeholder-image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

type Status = "idle" | "sending" | "sent" | "error";

const copy = {
  es: {
    eyebrow: "Booking internacional",
    heading: "Llevá Tango Furia a tu escenario",
    castTbd: "Duración y elenco (a confirmar)",
    directContact: "Contacto directo",
    organization: "Organización",
    contactName: "Nombre y cargo",
    email: "Email",
    location: "País y ciudad",
    dates: "Fechas estimadas",
    datesPlaceholder: "Ej. octubre 2026",
    show: "Producción de interés",
    tbd: "A definir",
    details: "Sala, aforo y contexto",
    sending: "Enviando…",
    submit: "Solicitar propuesta",
    thanks: "Gracias. Recibimos tu solicitud y te contactaremos a la brevedad.",
    errorPrefix: "No pudimos enviar el formulario ahora.",
    errorSuffix: "mientras lo resolvemos.",
    whatsappMessage: "Hola, quiero consultar por una presentación de Tango Furia Company.",
    whatsappLabel: "Consultar directo",
  },
  en: {
    eyebrow: "International booking",
    heading: "Bring Tango Furia to your stage",
    castTbd: "Running time and cast (TBC)",
    directContact: "Direct contact",
    organization: "Organization",
    contactName: "Name and role",
    email: "Email",
    location: "Country and city",
    dates: "Estimated dates",
    datesPlaceholder: "E.g. October 2026",
    show: "Production of interest",
    tbd: "Not sure yet",
    details: "Venue, capacity and context",
    sending: "Sending…",
    submit: "Request a proposal",
    thanks: "Thank you. We received your request and will get back to you shortly.",
    errorPrefix: "We couldn't send the form right now.",
    errorSuffix: "while we sort this out.",
    whatsappMessage: "Hi, I'd like to ask about booking a Tango Furia Company performance.",
    whatsappLabel: "Message us directly",
  },
};

/** Booking, condensado dentro de Contacto — y reutilizado al final de Inicio. */
export function BookingSectionA({ locale = "es" }: { locale?: Locale }) {
  const shows = getShows();
  const t = copy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const whatsapp = getWhatsAppCta(t.whatsappMessage, t.whatsappLabel, locale);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const labelStyle = {
    display: "flex",
    flexDirection: "column" as const,
    gap: 8,
    fontFamily: font.body,
    fontSize: 11,
    letterSpacing: ".2em",
    textTransform: "uppercase" as const,
    color: "rgba(243,237,228,.6)",
  };

  const inputStyle = {
    background: "transparent",
    border: 0,
    borderBottom: "1px solid rgba(243,237,228,.35)",
    padding: "10px 0",
    color: color.hueso,
    fontFamily: font.body,
    fontSize: 16,
    outline: "none",
    width: "100%",
  };
  const inputClass = "transition-colors duration-300 focus:!border-b-[#F3EDE4]";

  return (
    <div className="grid md:grid-cols-2" style={{ background: color.furia, color: color.hueso }}>
      <div className="px-6 md:px-14 lg:px-20 py-16 md:py-24" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
        <Reveal>
          <Eyebrow color="rgba(243,237,228,.6)" marginBottom={14}>
            {t.eyebrow}
          </Eyebrow>
          <h2 style={{ margin: 0, maxWidth: 420, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(24px, 3.2vw, 34px)", lineHeight: 1.08, letterSpacing: "-.01em" }}>
            {t.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-2" style={{ gap: "22px 32px" }}>
          {shows.map((show) => (
            <div key={show.slug}>
              <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 19, lineHeight: 1.1 }}>{show.title}</div>
              <div style={{ marginTop: 5, fontFamily: font.body, fontSize: 12, color: "rgba(243,237,228,.6)" }}>
                {t.castTbd}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 19, lineHeight: 1.1 }}>{t.directContact}</div>
            <div style={{ marginTop: 5, fontFamily: font.body, fontSize: 12, color: "rgba(243,237,228,.6)" }}>
              Instagram: {siteConfig.social.instagramHandle}
            </div>
            <div style={{ marginTop: 2, fontFamily: font.body, fontSize: 12, color: "rgba(243,237,228,.6)" }}>
              booking@tangofuria.com
              <ExampleBadge locale={locale} />
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="px-6 md:px-14 lg:px-20 py-16 md:py-24"
        style={{ background: "rgba(27,21,18,.22)", display: "flex", flexDirection: "column", gap: 20 }}
      >
        {status === "sent" ? (
          <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 26, lineHeight: 1.15 }}>
            {t.thanks}
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2" style={{ gap: 20 }}>
              <label style={labelStyle}>
                {t.organization}
                <input name="organization" required className={inputClass} style={inputStyle} />
              </label>
              <label style={labelStyle}>
                {t.contactName}
                <input name="contactName" required className={inputClass} style={inputStyle} />
              </label>
              <label style={labelStyle}>
                {t.email}
                <input name="email" type="email" required className={inputClass} style={inputStyle} />
              </label>
              <label style={labelStyle}>
                {t.location}
                <input name="location" className={inputClass} style={inputStyle} />
              </label>
              <label style={labelStyle}>
                {t.dates}
                <input name="dates" placeholder={t.datesPlaceholder} className={inputClass} style={inputStyle} />
              </label>
              <label style={labelStyle}>
                {t.show}
                <select name="show" className={inputClass} style={inputStyle}>
                  {shows.map((show) => (
                    <option key={show.slug} style={{ color: color.noche }}>
                      {show.title}
                    </option>
                  ))}
                  <option style={{ color: color.noche }}>{t.tbd}</option>
                </select>
              </label>
            </div>
            <label style={labelStyle}>
              {t.details}
              <textarea name="details" rows={3} className={inputClass} style={{ ...inputStyle, lineHeight: 1.5, resize: "vertical" }} />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="sm:w-fit transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: color.hueso,
                color: color.furia,
                border: 0,
                fontFamily: font.nav,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                padding: "18px 36px",
                cursor: status === "sending" ? "wait" : "pointer",
                width: "100%",
                opacity: status === "sending" ? 0.7 : 1,
              }}
            >
              {status === "sending" ? t.sending : t.submit}
            </button>
            {status === "error" && (
              <div style={{ fontFamily: font.body, fontSize: 13, color: "#F3D9D9" }}>
                {t.errorPrefix}{" "}
                <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                  {whatsapp.label}
                </a>{" "}
                {t.errorSuffix}
              </div>
            )}
          </>
        )}
      </form>
    </div>
  );
}
