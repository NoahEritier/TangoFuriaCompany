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

// Sin fecha confirmada de la próxima temporada: se deja vacío a propósito
// en vez de mostrar meses ya pasados como "próximas funciones". SeasonA.tsx
// renderiza un estado vacío honesto cuando este array está así — las
// funciones que SÍ ya pasaron van en `recentShows`, abajo. En cuanto el
// teatro confirme el próximo calendario, se carga acá.
export const seasonBlocks: SeasonBlock[] = [];

export type RecentShow = {
  id: string;
  date: string; // ISO date, o "YYYY-MM" cuando la nota de prensa no da el día exacto
  showSlug: string;
  note: string;
  sourceUrl: string;
};

// Funciones ya realizadas en el Teatro Municipal Colón durante 2026,
// confirmadas por prensa (La Capital de Mar del Plata) — ver lib/press.ts
// para las notas completas. Días exactos marcados como inferidos ("~") en
// `note` cuando la nota solo decía "este domingo" sin fecha en el texto.
export const recentShows: RecentShow[] = [
  {
    id: "2026-05-03",
    date: "2026-05-03",
    showSlug: "tango-furia",
    note: "Función previa a la partida hacia la gira por Polonia, con la voz en vivo de Anastasia Romanova.",
    sourceUrl: "https://www.lacapitalmdp.com/ultimo-show-de-tango-furia-antes-de-su-gira-por-polonia/",
  },
  {
    id: "2026-06-12",
    date: "2026-06-12",
    showSlug: "tango-furia",
    note: "Función especial de regreso de la gira por Polonia, con más de 30 artistas en escena.",
    sourceUrl: "https://www.lacapitalmdp.com/fue-emocionante-ver-como-el-tango-genera-la-misma-pasion-y-conexion/",
  },
  {
    id: "2026-07",
    date: "2026-07",
    showSlug: "tango-furia",
    note: "Función entre lo tradicional y lo contemporáneo del género, con versiones electrónicas (fecha exacta de julio sin confirmar).",
    sourceUrl: "https://www.lacapitalmdp.com/tango-furia-nueva-funcion-entre-la-tradicion-y-lo-contemporaneo-del-genero/",
  },
  {
    id: "2026-08",
    date: "2026-08",
    showSlug: "tango-furia",
    note: "Función con más de diez cambios de vestuario y diseño de luces de Juan Manuel Alías (fecha exacta de agosto sin confirmar).",
    sourceUrl: "https://www.lacapitalmdp.com/nueva-oportunidad-para-disfrutar-el-virtuosismo-de-tango-furia/",
  },
];
