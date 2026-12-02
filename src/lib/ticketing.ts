/**
 * Ticketing is not integrated yet — reservations run through Instagram DM.
 * This resolver is the single seam to connect a platform later
 * (Passline / All Access / Central Ticket / Vivex, client's call).
 * Every "comprar entradas" CTA in the UI must call this instead of
 * hardcoding a URL, so wiring a real platform is a one-file change.
 */
import type { SeasonBlock } from "@/content/shows";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/components/layout/nav-links";

export type TicketingCta =
  | { mode: "buy"; url: string; label: string }
  | { mode: "instagram"; url: string; label: string };

const labels = {
  es: { buy: "Comprar entradas", instagram: "Reservar por Instagram" },
  en: { buy: "Buy tickets", instagram: "Reserve via Instagram" },
};

export function getTicketingCta(block: SeasonBlock, locale: Locale = "es"): TicketingCta {
  const t = labels[locale];
  if (block.ticketingUrl) {
    return { mode: "buy", url: block.ticketingUrl, label: t.buy };
  }
  return {
    mode: "instagram",
    url: siteConfig.social.instagram,
    label: t.instagram,
  };
}
