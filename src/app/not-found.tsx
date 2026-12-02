"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { localeFromPathname } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { color, font } from "@/design/tokens";

const copy = {
  es: {
    heading: "Esta página se fue de gira",
    body: "No encontramos lo que buscabas. Volvé al inicio o mirá las próximas funciones.",
    home: "Ir al inicio",
    shows: "Ver espectáculos",
  },
  en: {
    heading: "This page went on tour",
    body: "We couldn't find what you were looking for. Head back home or check out upcoming shows.",
    home: "Go home",
    shows: "See shows",
  },
};

export default function NotFound() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const t = copy[locale];
  const homeHref = locale === "es" ? "/" : "/en";
  const showsHref = locale === "es" ? "/espectaculos" : "/en/shows";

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
          {t.heading}
        </h1>
        <p style={{ margin: "22px 0 34px", maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.7)" }}>
          {t.body}
        </p>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <Link
            href={homeHref}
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
            {t.home}
          </Link>
          <Link
            href={showsHref}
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
            {t.shows}
          </Link>
        </div>
      </div>
      <FooterA />
    </>
  );
}
