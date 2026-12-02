import { siteConfig } from "@/content/site";

/**
 * Seam de contacto de baja fricción, hermano de getTicketingCta (ver
 * lib/ticketing.ts): mientras siteConfig.contact.whatsapp sea null, todo
 * CTA que lo use cae a Instagram en vez de mostrar un wa.me roto o un
 * número inventado. Apenas el cliente confirme su WhatsApp Business, este
 * es el único lugar a tocar.
 */
export type ContactCta = { mode: "whatsapp"; url: string; label: string } | { mode: "instagram"; url: string; label: string };

export function getWhatsAppCta(message: string, label = "Escribir por WhatsApp"): ContactCta {
  const number = siteConfig.contact.whatsapp;
  if (number) {
    return { mode: "whatsapp", url: `https://wa.me/${number}?text=${encodeURIComponent(message)}`, label };
  }
  return { mode: "instagram", url: siteConfig.social.instagram, label: "Consultar por Instagram" };
}
