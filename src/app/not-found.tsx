import Link from "next/link";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { Eyebrow } from "@/components/ui/eyebrow";
import { color, font } from "@/design/tokens";

export default function NotFound() {
  return (
    <>
      <HeaderA />
      <div
        className="px-6 md:px-14 lg:px-20 py-28 md:py-36"
        style={{ background: color.noche, color: color.hueso, flex: 1 }}
      >
        <Eyebrow marginBottom={14}>404</Eyebrow>
        <h1
          style={{
            margin: 0,
            fontFamily: font.display,
            fontWeight: 320,
            fontSize: "clamp(36px, 5vw, 56px)",
            lineHeight: 1.04,
            letterSpacing: "-.01em",
          }}
        >
          Esta página se fue de gira
        </h1>
        <p style={{ margin: "22px 0 34px", maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.7)" }}>
          No encontramos lo que buscabas. Volvé al inicio o mirá las próximas funciones.
        </p>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              background: color.furia,
              color: color.hueso,
              fontFamily: font.nav,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              padding: "16px 30px",
            }}
          >
            Ir al inicio
          </Link>
          <Link
            href="/espectaculos"
            style={{
              border: `1px solid ${color.hueso}`,
              color: color.hueso,
              fontFamily: font.nav,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              padding: "16px 30px",
            }}
          >
            Ver espectáculos
          </Link>
        </div>
      </div>
      <FooterA />
    </>
  );
}
