import { siteConfig } from "@/content/site";
import type { Locale } from "@/components/layout/nav-links";

/**
 * Seam de contacto de baja fricción, hermano de getTicketingCta (ver
 * lib/ticketing.ts): mientras siteConfig.contact.whatsapp sea null, todo
 * CTA que lo use cae a Instagram en vez de mostrar un wa.me roto o un
 * número inventado. Apenas el cliente confirme su WhatsApp Business, este
 * es el único lugar a tocar.
 */
export type ContactCta = { mode: "whatsapp"; url: string; label: string } | { mode: "instagram"; url: string; label: string };

const defaultLabels = {
  es: { whatsapp: "Escribir por WhatsApp", instagram: "Consultar por Instagram" },
  en: { whatsapp: "Message on WhatsApp", instagram: "Ask on Instagram" },
};

export function getWhatsAppCta(message: string, label?: string, locale: Locale = "es"): ContactCta {
  const number = siteConfig.contact.whatsapp;
  const t = defaultLabels[locale];
  if (number) {
    return { mode: "whatsapp", url: `https://wa.me/${number}?text=${encodeURIComponent(message)}`, label: label ?? t.whatsapp };
  }
  return { mode: "instagram", url: siteConfig.social.instagram, label: t.instagram };
}
