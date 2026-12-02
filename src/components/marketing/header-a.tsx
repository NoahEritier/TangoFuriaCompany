"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { color, font } from "@/design/tokens";
import { navLinksFor, routes, localeFromPathname } from "@/components/layout/nav-links";
import { LangToggle } from "./lang-toggle";
import { Logo } from "./logo";

/**
 * Dirección 1a — Noche. Ported from the handoff header, with two
 * necessary adaptations for a real multi-page site (the mockup was a
 * single fixed-width canvas): a solid translucent backdrop instead of
 * fully transparent (so it stays legible on pages that open on a light
 * section), and a mobile menu. El idioma se detecta por la pathname
 * (ver localeFromPathname) en vez de recibirse como prop — así header y
 * footer no dependen de que cada page.tsx se acuerde de pasarlo.
 */
export function HeaderA() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const links = navLinksFor(locale);
  const ticketsHref = locale === "es" ? routes[1].es : routes[1].en;
  const ticketsLabel = locale === "es" ? "Entradas" : "Tickets";
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        padding: "26px 24px",
        background: "rgba(27,21,18,.88)",
        backdropFilter: "blur(10px)",
        fontFamily: font.nav,
      }}
      className="md:!px-14"
    >
      <Logo size={27} href={locale === "es" ? "/" : "/en"} />

      <nav className="hidden xl:flex" style={{ gap: 28, fontSize: 12, letterSpacing: ".15em", textTransform: "uppercase" }}>
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                position: "relative",
                color: color.hueso,
                opacity: active ? 1 : 0.7,
                paddingBottom: 4,
                borderBottom: active ? `2px solid ${color.furia}` : "2px solid transparent",
                transition: "opacity .3s",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden xl:flex" style={{ alignItems: "center", gap: 22 }}>
        <LangToggle borderColor="rgba(243,237,228,.3)" textColor={color.hueso} />
        <Link
          href={ticketsHref}
          style={{
            border: `1px solid ${color.furia}`,
            padding: "11px 20px",
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: ".18em",
            textTransform: "uppercase",
            color: color.hueso,
            background: color.furia,
          }}
        >
          {ticketsLabel}
        </Link>
      </div>

      <button
        type="button"
        aria-label={locale === "es" ? "Abrir menú" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="xl:hidden"
        style={{ color: color.hueso, background: "transparent", border: 0, fontFamily: font.nav, fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase" }}
      >
        {open ? (locale === "es" ? "Cerrar" : "Close") : (locale === "es" ? "Menú" : "Menu")}
      </button>

      {open && (
        <div
          className="xl:hidden"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: color.nocheDeep,
            padding: "8px 24px 28px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                padding: "14px 0",
                borderBottom: "1px solid rgba(243,237,228,.12)",
                color: color.hueso,
                fontSize: 13,
                letterSpacing: ".15em",
                textTransform: "uppercase",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
            <LangToggle borderColor="rgba(243,237,228,.3)" textColor={color.hueso} />
          </div>
          <Link
            href={ticketsHref}
            onClick={() => setOpen(false)}
            style={{
              marginTop: 16,
              border: `1px solid ${color.furia}`,
              background: color.furia,
              padding: "13px 20px",
              textAlign: "center",
              fontSize: 11.5,
              fontWeight: 600,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: color.hueso,
            }}
          >
            {ticketsLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
