import { color, font } from "@/design/tokens";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/components/layout/nav-links";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const roleLabels = {
  es: { director: "Director", coDirector: "Co-dirección", singer: "Cantante" },
  en: { director: "Director", coDirector: "Co-director", singer: "Singer" },
};

const copy = {
  es: {
    eyebrow: "La compañía",
    heading: "Elenco",
    subtitle: "Dirección artística, co-dirección y la voz que abre cada función.",
    placeholder: (name: string) => `Retrato — ${name} (pendiente)`,
    note: (large: number, touring: number) => (
      <>
        Estos tres son los que podemos nombrar y mostrar hoy. Sobre el escenario, la compañía
        sostiene <span style={{ color: color.estrella }}>+{large}</span>{" "}
        artistas en sus producciones más grandes, con un núcleo de{" "}
        <span style={{ color: color.estrella }}>{touring}</span> en gira
        internacional constante.
      </>
    ),
  },
  en: {
    eyebrow: "The company",
    heading: "Cast",
    subtitle: "Artistic direction, co-direction, and the voice that opens every show.",
    placeholder: (name: string) => `Portrait — ${name} (pending)`,
    note: (large: number, touring: number) => (
      <>
        These three are the ones we can name and show today. On stage, the company
        carries <span style={{ color: color.estrella }}>{large}+</span>{" "}
        artists in its largest productions, with a core of{" "}
        <span style={{ color: color.estrella }}>{touring}</span> constantly
        touring internationally.
      </>
    ),
  },
};

/** Dirección 1a — Noche. */
export function CastGridA({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];
  const roles = roleLabels[locale];
  const cast = [
    { name: siteConfig.company.director, role: roles.director },
    { name: siteConfig.company.coDirector, role: roles.coDirector },
    { name: siteConfig.cast.featuredSinger, role: roles.singer },
  ];

  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.nocheDeep }}>
      <div className="mx-auto max-w-[1320px]">
        <div style={{ maxWidth: 680, marginBottom: 64 }}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.02, letterSpacing: "-.01em", color: color.hueso }}>
            {t.heading}
          </h1>
          <p style={{ margin: "26px 0 0", fontFamily: font.body, fontSize: 16, lineHeight: 1.72, color: "rgba(243,237,228,.7)" }}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3" style={{ gap: 24 }}>
          {cast.map((member, i) => (
            <Reveal key={member.name} delay={i * 100}>
              <div>
                <div
                  className="grayscale contrast-125"
                  style={{ position: "relative", aspectRatio: "3 / 4", overflow: "hidden" }}
                >
                  <PlaceholderImage label={t.placeholder(member.name)} dark fill />
                </div>
                <div className="w-7" style={{ marginTop: 16, height: 3, background: color.furia }} />
                <div style={{ marginTop: 14, fontFamily: font.display, fontWeight: 320, fontSize: 21, lineHeight: 1.1, color: color.hueso }}>
                  {member.name}
                </div>
                <div style={{ marginTop: 7, fontFamily: font.body, fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(243,237,228,.5)" }}>
                  {member.role}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ maxWidth: 640, marginTop: 56, paddingTop: 28, borderTop: `1px solid ${color.furia}` }}>
            <p style={{ margin: 0, fontFamily: font.body, fontSize: 14.5, lineHeight: 1.7, color: "rgba(243,237,228,.6)" }}>
              {t.note(siteConfig.cast.largeProductionSize, siteConfig.cast.touringCoreSize)}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
