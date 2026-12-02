import Image from "next/image";
import { color, font } from "@/design/tokens";
import { photo } from "@/design/images";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

/**
 * Mosaico tipo bento: cada celda ocupa 1 o 2 columnas/filas de una grilla
 * de alto fijo por fila, según la orientación real de la foto (retrato
 * 3:4 → celda alta; horizontal 3:2 → celda ancha) en vez de una grilla
 * pareja de cuadrados. `grid-auto-flow: dense` (ver estilo del contenedor)
 * rellena los huecos que deja esa mezcla de tamaños. Repetir fotos acá es
 * intencional — no hay suficientes fotos distintas todavía para una
 * grilla grande sin repetir, y el cliente lo pidió así.
 */
const tiles: { src: string; alt: string; altEn: string; col: 1 | 2; row: 1 | 2 }[] = [
  { src: photo.ensembleBlackLiftsBrick, alt: "Elenco completo en escena, levantadas, pared de ladrillo", altEn: "Full cast on stage, lifts, brick wall", col: 2, row: 2 },
  { src: photo.venueCrestPerformance, alt: "La compañía bailando en una presentación en vivo", altEn: "The company dancing at a live performance", col: 2, row: 1 },
  { src: photo.coupleWindowGuitar, alt: "Pareja principal en una escena de estudio", altEn: "Lead couple in a studio scene", col: 1, row: 2 },
  { src: photo.stageDipBrick, alt: "Pareja en escena, pared de ladrillo y mesas de cabaret", altEn: "Couple on stage, brick wall and cabaret tables", col: 1, row: 1 },
  { src: photo.awardsCeremony, alt: "Entrega de un premio a la compañía", altEn: "An award being presented to the company", col: 1, row: 1 },
  { src: photo.coupleEmbraceBlueCredit, alt: "Pareja en un abrazo dramático, luz azul", altEn: "Couple in a dramatic embrace, blue light", col: 1, row: 2 },
  { src: photo.venueCrestLineup, alt: "Elenco saludando al final de una función", altEn: "Cast taking a bow at the end of a show", col: 2, row: 1 },
  { src: photo.ensemblePastelKicks, alt: "Elenco en movimiento, vestuario a cuadros y pastel", altEn: "Cast in motion, checkered and pastel costumes", col: 1, row: 2 },
  { src: photo.coupleWindowSeated, alt: "Pareja sentada en el vano de una ventana", altEn: "Couple seated in a window frame", col: 1, row: 1 },
  { src: photo.stageDipBrick, alt: "Pareja en escena, pared de ladrillo y mesas de cabaret", altEn: "Couple on stage, brick wall and cabaret tables", col: 1, row: 1 },
  { src: photo.awardsCeremony, alt: "Entrega de un premio a la compañía", altEn: "An award being presented to the company", col: 2, row: 1 },
  { src: photo.coupleWindowGuitar, alt: "Pareja principal en una escena de estudio", altEn: "Lead couple in a studio scene", col: 1, row: 2 },
];

const colClass: Record<1 | 2, string> = { 1: "col-span-1", 2: "col-span-2" };
const rowClass: Record<1 | 2, string> = { 1: "row-span-1", 2: "row-span-2" };

const copy = {
  es: { eyebrow: "Galería", heading: "La función desde adentro", cta: "Seguir en Instagram" },
  en: { eyebrow: "Gallery", heading: "The show from the inside", cta: "Follow on Instagram" },
};

/** Galería con fotografía real de la compañía, en mosaico. Seguir en Instagram queda como link secundario. */
export function GalleryA({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.nocheDeep, color: color.hueso }}>
      <div className="mx-auto max-w-[1320px]">
        <div className="flex-col md:flex-row md:items-end md:justify-between" style={{ display: "flex", marginBottom: 36, gap: 20 }}>
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(24px, 3.4vw, 34px)", lineHeight: 1.05, letterSpacing: "-.01em", maxWidth: 480 }}>
              {t.heading}
            </h2>
          </div>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.03]"
            style={{
              border: `1px solid ${color.furia}`,
              background: color.furia,
              color: color.hueso,
              fontFamily: font.nav,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              padding: "14px 24px",
              whiteSpace: "nowrap",
              width: "fit-content",
            }}
          >
            {t.cta}
          </a>
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px]"
          style={{ gap: 8, gridAutoFlow: "dense" }}
        >
          {tiles.map((tile, i) => (
            <Reveal
              key={`${tile.src}-${i}`}
              delay={Math.min(i * 40, 320)}
              className={`group ${colClass[tile.col]} ${rowClass[tile.row]}`}
              style={{ position: "relative", overflow: "hidden" }}
            >
              <Image
                src={tile.src}
                alt={locale === "es" ? tile.alt : tile.altEn}
                fill
                className="transition-transform duration-500 ease-out group-hover:scale-110"
                style={{ objectFit: "cover" }}
                sizes="(min-width: 640px) 25vw, 50vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
