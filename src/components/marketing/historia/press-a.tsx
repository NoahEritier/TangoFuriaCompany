import { color, font } from "@/design/tokens";
import { pressItems } from "@/content/press";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const monthNames = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} de ${monthNames[month - 1]} de ${year}`;
}

/** "En los medios": cobertura de prensa real, verificada URL por URL. */
export function PressA() {
  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.nocheDeep, color: color.hueso }}>
      <div className="mx-auto max-w-[1320px]">
        <div style={{ maxWidth: 620, marginBottom: 48 }}>
          <Eyebrow>En los medios</Eyebrow>
          <h2 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: 1.08, letterSpacing: "-.01em" }}>
            Lo que dice la prensa de Mar del Plata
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
                  {item.outlet} · {formatDate(item.date)}
                </div>
                <div style={{ marginTop: 10, fontFamily: font.display, fontWeight: 320, fontSize: 19, lineHeight: 1.25 }}>
                  {item.headline}
                </div>
                {item.quote && (
                  <p style={{ margin: "12px 0 0", fontFamily: font.body, fontSize: 13.5, lineHeight: 1.6, fontStyle: "italic", color: "rgba(243,237,228,.65)" }}>
                    &ldquo;{item.quote}&rdquo;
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
                  Leer nota
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
