import { color, font } from "@/design/tokens";
import { pressItems } from "@/content/press";
import type { Locale } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const monthNames = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

function formatDate(iso: string, locale: Locale) {
  const names = monthNames[locale];
  const [year, month, day] = iso.split("-").map(Number);
  if (locale === "en") return `${names[month - 1]} ${day}, ${year}`;
  return `${day} de ${names[month - 1]} de ${year}`;
}

const copy = {
  es: { eyebrow: "En los medios", heading: "Cada nota, con fecha y fuente", readMore: "Leer nota" },
  en: { eyebrow: "In the media", heading: "Every article, dated and sourced", readMore: "Read article" },
};

/** "En los medios": cobertura de prensa real, verificada URL por URL. */
export function PressA({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.nocheDeep, color: color.hueso }}>
      <div className="mx-auto max-w-[1320px]">
        <div style={{ maxWidth: 620, marginBottom: 48 }}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: 1.08, letterSpacing: "-.01em" }}>
            {t.heading}
          </h2>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {pressItems.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block transition-opacity duration-300 hover:opacity-80"
              >
                <div style={{ fontFamily: font.body, fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: color.estrella }}>
                  {item.outlet} · {formatDate(item.date, locale)}
                </div>
                <div style={{ marginTop: 10, fontFamily: font.display, fontWeight: 320, fontSize: 19, lineHeight: 1.25 }}>
                  {locale === "es" ? item.headline : item.headlineEn}
                </div>
                {locale === "es" && item.quote && (
                  <p style={{ margin: "12px 0 0", fontFamily: font.body, fontSize: 13.5, lineHeight: 1.6, fontStyle: "italic", color: "rgba(243,237,228,.65)" }}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                )}
                {locale === "en" && item.summaryEn && (
                  <p style={{ margin: "12px 0 0", fontFamily: font.body, fontSize: 13.5, lineHeight: 1.6, color: "rgba(243,237,228,.65)" }}>
                    {item.summaryEn}
                  </p>
                )}
                <div
                  className="group-hover:!border-[#F3EDE4]"
                  style={{
                    marginTop: 14,
                    display: "inline-block",
                    fontFamily: font.nav,
                    fontSize: 11,
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    borderBottom: "1px solid rgba(243,237,228,.3)",
                    paddingBottom: 3,
                  }}
                >
                  {t.readMore}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
