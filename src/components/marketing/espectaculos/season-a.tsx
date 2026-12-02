import { color, font } from "@/design/tokens";
import { getSeasonBlocks, getShow, getRecentShows } from "@/lib/shows";
import { getTicketingCta } from "@/lib/ticketing";
import { getWhatsAppCta } from "@/lib/contact";
import type { Locale } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const monthNames = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

function formatRecentDate(iso: string, locale: Locale): string {
  const names = monthNames[locale];
  const parts = iso.split("-").map(Number);
  if (locale === "en") {
    if (parts.length === 2) return `${names[parts[1] - 1]} ${parts[0]}`;
    return `${names[parts[1] - 1]} ${parts[2]}, ${parts[0]}`;
  }
  if (parts.length === 2) return `${names[parts[1] - 1]} de ${parts[0]}`;
  return `${parts[2]} de ${names[parts[1] - 1]} de ${parts[0]}`;
}

const copy = {
  es: {
    eyebrow: "Calendario",
    heading: "Funciones por mes",
    recent: "Funciones recientes",
    emptyTitle: "Próxima temporada: fechas a confirmar",
    emptyBody: "La compañía ya se presentó varias veces en el Teatro Municipal Colón este año. En cuanto el teatro confirme el próximo calendario, lo vas a ver acá primero.",
    emptyCtaMessage: "Hola, quiero saber cuándo son las próximas funciones de Tango Furia.",
    emptyCtaLabel: "Avisenme cuando haya fecha",
    tbd: "Fechas exactas a confirmar",
  },
  en: {
    eyebrow: "Calendar",
    heading: "Shows by month",
    recent: "Recent shows",
    emptyTitle: "Next season: dates to be announced",
    emptyBody: "The company has already performed several times at Teatro Municipal Colón this year. As soon as the theater confirms the next calendar, you'll see it here first.",
    emptyCtaMessage: "Hi, I'd like to know when Tango Furia's next shows are.",
    emptyCtaLabel: "Notify me when there's a date",
    tbd: "Exact dates to be confirmed",
  },
};

/**
 * Dirección 1a — Noche. Una columna por mes de temporada (getSeasonBlocks()),
 * separadas por líneas verticales en vez de filas apiladas con líneas
 * horizontales. exactDates es null hasta que el cliente confirme el
 * calendario — nunca se inventa un día puntual, solo se muestra la nota
 * "a confirmar". "Funciones recientes" (getRecentShows) son funciones ya
 * pasadas, confirmadas por prensa — sirven de prueba de actividad mientras
 * no hay próxima fecha confirmada.
 */
export function SeasonA({ locale = "es" }: { locale?: Locale }) {
  const blocks = getSeasonBlocks();
  const recent = getRecentShows();
  const t = copy[locale];
  const seasonCta = getWhatsAppCta(t.emptyCtaMessage, t.emptyCtaLabel, locale);

  return (
    <div className="px-6 md:px-14 lg:px-20 pt-20 pb-24 md:pt-28 md:pb-32" style={{ background: color.noche }}>
      <div className="mx-auto max-w-[1320px]">
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: 1.08, letterSpacing: "-.01em", color: color.hueso }}>
            {t.heading}
          </h2>
        </div>

        {recent.length > 0 && (
          <Reveal>
            <div style={{ marginBottom: 56, maxWidth: 900 }}>
              <div style={{ fontFamily: font.nav, fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase", color: color.ambar, marginBottom: 18 }}>
                {t.recent}
              </div>
              <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {recent.map((show) => (
                  <a
                    key={show.id}
                    href={show.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block transition-opacity duration-300 hover:opacity-75"
                  >
                    <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 17, color: color.hueso }}>
                      {formatRecentDate(show.date, locale)}
                    </div>
                    <p style={{ margin: "6px 0 0", fontFamily: font.body, fontSize: 13.5, lineHeight: 1.55, color: "rgba(243,237,228,.6)" }}>
                      {locale === "es" ? show.note : show.noteEn}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {blocks.length === 0 ? (
          <Reveal>
            <div
              className="px-6 py-14 sm:px-10"
              style={{ border: `1px solid ${color.furia}`, maxWidth: 560 }}
            >
              <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 22, lineHeight: 1.2, color: color.hueso }}>
                {t.emptyTitle}
              </div>
              <p style={{ margin: "14px 0 24px", fontFamily: font.body, fontSize: 14.5, lineHeight: 1.6, color: "rgba(243,237,228,.6)" }}>
                {t.emptyBody}
              </p>
              <a
                href={seasonCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 inline-block transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  border: `1px solid ${color.furia}`,
                  background: color.furia,
                  fontFamily: font.nav,
                  fontSize: 11.5,
                  fontWeight: 600,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  color: color.hueso,
                  whiteSpace: "nowrap",
                }}
              >
                {seasonCta.label}
              </a>
            </div>
          </Reveal>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ borderTop: `1px solid ${color.furia}`, borderBottom: `1px solid ${color.furia}` }}>
          {blocks.map((block, i) => {
            const show = getShow(block.showSlug);
            const cta = getTicketingCta(block, locale);
            return (
              <div
                key={block.id}
                className={`py-8 px-0 sm:px-8 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""}`}
                style={i > 0 ? { borderColor: "rgba(138,19,50,.5)" } : undefined}
              >
                <Reveal delay={i * 100}>
                  <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 30, lineHeight: 1, color: color.estrella }}>
                    {block.month}
                    <span style={{ fontSize: 15, marginLeft: 8, color: "rgba(243,237,228,.4)" }}>{block.year}</span>
                  </div>

                  <div style={{ marginTop: 18 }}>
                    <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 19, lineHeight: 1.15, color: color.hueso }}>
                      {show?.title ?? block.showSlug}
                    </div>
                    <div style={{ marginTop: 6, fontFamily: font.body, fontSize: 14, color: "rgba(243,237,228,.58)" }}>
                      {block.venue} · {block.address}
                    </div>
                    <div style={{ marginTop: 6, fontFamily: font.body, fontSize: 12.5, fontStyle: "italic", color: "rgba(243,237,228,.4)" }}>
                      {t.tbd}
                    </div>
                  </div>

                  <a
                    href={cta.url}
                    target={cta.mode === "instagram" ? "_blank" : undefined}
                    rel={cta.mode === "instagram" ? "noopener noreferrer" : undefined}
                    className="mt-6 px-6 py-3.5 inline-block transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      width: "fit-content",
                      border: `1px solid ${color.furia}`,
                      background: color.furia,
                      fontFamily: font.nav,
                      fontSize: 11.5,
                      fontWeight: 600,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: color.hueso,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cta.label}
                  </a>
                </Reveal>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}
