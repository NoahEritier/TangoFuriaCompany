import Image from "next/image";
import { color, font } from "@/design/tokens";
import { photo } from "@/design/images";
import { siteConfig } from "@/content/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const tiles: { src: string; alt: string }[] = [
  { src: photo.coupleWindowGuitar, alt: "Pareja principal en una escena de estudio" },
  { src: photo.onStageBluePyramid, alt: "Elenco en escena, formación piramidal con luz azul" },
  { src: photo.dipDramatic, alt: "Pareja en una quebrada dramática" },
  { src: photo.ensembleBlackLiftsBrick, alt: "Elenco completo en escena, levantadas, pared de ladrillo" },
  { src: photo.vintageLinePastel, alt: "Número de época con vestuario pastel" },
  { src: photo.venueCrestPerformance, alt: "La compañía bailando en una presentación en vivo" },
  { src: photo.coupleEmbraceBlueCredit, alt: "Pareja en un abrazo dramático, luz azul" },
  { src: photo.awardsCeremony, alt: "Entrega de un premio a la compañía" },
  { src: photo.stageDipBrick, alt: "Pareja en escena, pared de ladrillo y mesas de cabaret" },
  { src: photo.ensemblePastelKicks, alt: "Elenco en movimiento, vestuario a cuadros y pastel" },
  { src: photo.coupleWindowSeated, alt: "Pareja sentada en el vano de una ventana" },
  { src: photo.venueCrestLineup, alt: "Elenco saludando al final de una función" },
];

/**
 * Galería con fotografía real de la compañía (no un embed de Instagram:
 * ver auditoría — un feed en vivo requeriría elegir proveedor y mantener
 * credenciales). Seguir en Instagram queda como link secundario, no como
 * la promesa principal de la sección.
 */
export function GalleryA() {
  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.nocheDeep, color: color.hueso }}>
      <div className="mx-auto max-w-[1320px]">
        <div className="flex-col md:flex-row md:items-end md:justify-between" style={{ display: "flex", marginBottom: 36, gap: 20 }}>
          <div>
            <Eyebrow>Galería</Eyebrow>
            <h2 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(24px, 3.4vw, 34px)", lineHeight: 1.05, letterSpacing: "-.01em", maxWidth: 480 }}>
              La función desde adentro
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
            Seguir en Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4" style={{ gap: 8 }}>
          {tiles.map((tile, i) => (
            <Reveal key={tile.src} delay={i * 50}>
              <div className="group" style={{ position: "relative", display: "block", aspectRatio: "1 / 1", overflow: "hidden" }}>
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  className="transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{ objectFit: "cover" }}
                  sizes="25vw"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
