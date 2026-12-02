import Image from "next/image";
import { color, font } from "@/design/tokens";
import { photo } from "@/design/images";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const copy = {
  es: {
    alt: "Pareja en movimiento, Tango Furia Company",
    eyebrow: "La compañía",
    heading: "Veinte años, de Mar del Plata al mundo",
    p1: (co: string) =>
      `Dirigida por Emmanuel Marín, con co-dirección de ${co} —subcampeones del Mundial de Tango 2020—, la compañía construyó un lenguaje propio en Mar del Plata: el tango de pista llevado a la escala del gran teatro.`,
    p2: "De la temporada marplatense a las giras por India (Festival Mood Indigo, 2025) y Polonia (2026), reconocidos con el Premio Estrella de Mar a Mejor Espectáculo de Danza en 2024 y 2026.",
    years: "Años",
    touring: "En gira",
    large: "En producciones grandes",
  },
  en: {
    alt: "Couple in motion, Tango Furia Company",
    eyebrow: "The company",
    heading: "Twenty years, from Mar del Plata to the world",
    p1: (co: string) =>
      `Directed by Emmanuel Marín, co-directed by ${co} — runners-up at the 2020 Tango World Championship — the company built its own language in Mar del Plata: social tango brought up to grand-theater scale.`,
    p2: "From its home season to tours of India (Mood Indigo Festival, 2025) and Poland (2026), recognized with the Estrella de Mar Award for Best Dance Show in 2024 and 2026.",
    years: "Years",
    touring: "On tour",
    large: "In large productions",
  },
};

/** Dirección 1a — Noche. */
export function CompanyA({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];
  const stats = [
    { value: "20", label: t.years },
    { value: String(siteConfig.cast.touringCoreSize), label: t.touring },
    { value: `${siteConfig.cast.largeProductionSize}+`, label: t.large },
  ];

  return (
    <div className="grid md:grid-cols-[.82fr_1fr]" style={{ background: color.noche }}>
      <div className="min-h-[300px] md:min-h-0 overflow-hidden" style={{ position: "relative" }}>
        <Image
          src={photo.coupleWindowSeated}
          alt={t.alt}
          fill
          style={{ objectFit: "cover" }}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </div>
      <div className="px-6 md:px-16 lg:px-20 py-16 md:py-24">
        <Reveal>
          <Eyebrow marginBottom={28}>{t.eyebrow}</Eyebrow>
          <h2 style={{ margin: 0, maxWidth: 480, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(26px, 3.2vw, 38px)", lineHeight: 1.1, letterSpacing: "-.01em", color: color.hueso }}>
            {t.heading}
          </h2>
          <p style={{ margin: "28px 0 18px", maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.74)" }}>
            {t.p1(siteConfig.company.coDirector)}
          </p>
          <p style={{ margin: 0, maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.74)" }}>
            {t.p2}
          </p>
          <div className="grid grid-cols-3 gap-4 md:gap-7" style={{ marginTop: 48, maxWidth: 480 }}>
            {stats.map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: font.display, fontWeight: 320, fontSize: 34, lineHeight: 1, color: color.estrella }}>{s.value}</div>
                <div style={{ marginTop: 10, fontFamily: font.body, fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(243,237,228,.55)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
