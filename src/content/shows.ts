/**
 * Show + season content. This is the "CMS": a typed data file Codice edits
 * directly and redeploys. `src/lib/shows.ts` wraps access to this file behind
 * accessor functions — if the client later needs to self-edit the season
 * without a developer, swap those accessors for a headless CMS client
 * (e.g. Sanity) without touching any page or component.
 */

export type Show = {
  slug: string;
  title: string;
  kind: "insignia" | "estreno";
  premiereDate?: string; // ISO date, only set when confirmed by press
  tagline: string;
  synopsis: string;
};

export const shows: Show[] = [
  {
    slug: "tango-furia",
    title: "Tango Furia",
    kind: "insignia",
    tagline: "El espectáculo insignia de la compañía",
    synopsis:
      "La obra que da nombre a la compañía, en cartel recurrente en cada temporada del Teatro Municipal Colón y eje del repertorio que Tango Furia Company llevó a escenarios de Europa y Asia.",
  },
  {
    slug: "eterno",
    title: "Eterno",
    kind: "estreno",
    premiereDate: "2025-01-11",
    tagline: "Estrenado el 11 de enero de 2025",
    synopsis:
      "La producción más reciente de la compañía, sumada al repertorio de temporada junto a \"Tango Furia\".",
  },
];

export type SeasonBlock = {
  id: string;
  showSlug: string;
  month: string;
  year: number;
  venue: string;
  address: string;
  // Exact days/times per month are not yet confirmed by the client — see
  // pending decisions. Keep this field null until real dates land; the UI
  // must not render a fabricated date.
  exactDates: string[] | null;
  ticketingUrl: string | null;
};

// Mayo/junio/julio 2026 (y, según prensa, también agosto) ya se hicieron
// — ver lacapitalmdp.com, notas de 07/06/2026 y 13/08/2026. Sin fecha
// confirmada de la próxima temporada: se deja vacío a propósito en vez de
// mostrar meses pasados como "próximas funciones". SeasonA.tsx renderiza
// un estado vacío honesto cuando este array está así. En cuanto el teatro
// confirme el calendario siguiente, se carga acá.
export const seasonBlocks: SeasonBlock[] = [];
