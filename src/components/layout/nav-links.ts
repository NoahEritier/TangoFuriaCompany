export type Locale = "es" | "en";

/**
 * Tabla bilingüe de rutas: una fila por página, con su slug y label en
 * cada idioma. Es la única fuente de verdad para armar el nav (navLinks)
 * y para que LangToggle sepa a qué URL llevar al cambiar de idioma
 * (ver getAltPath en lang-toggle.tsx) — nunca hardcodear un slug /en/...
 * fuera de acá.
 */
export const routes = [
  { id: "home", es: "/", en: "/en", labelEs: "Inicio", labelEn: "Home" },
  { id: "shows", es: "/espectaculos", en: "/en/shows", labelEs: "Espectáculos", labelEn: "Shows" },
  { id: "cast", es: "/elenco", en: "/en/cast", labelEs: "Elenco", labelEn: "Cast" },
  { id: "history", es: "/historia", en: "/en/history", labelEs: "Historia", labelEn: "History" },
  { id: "workshops", es: "/talleres", en: "/en/workshops", labelEs: "Talleres", labelEn: "Workshops" },
  { id: "contact", es: "/contacto", en: "/en/contact", labelEs: "Contacto", labelEn: "Contact" },
] as const;

export function navLinksFor(locale: Locale) {
  return routes
    .filter((r) => r.id !== "home")
    .map((r) => ({ href: locale === "es" ? r.es : r.en, label: locale === "es" ? r.labelEs : r.labelEn }));
}

/** Dada la pathname actual, la URL equivalente en el otro idioma (o la home de ese idioma si no hay match). */
export function getAltPath(pathname: string, targetLocale: Locale): string {
  const match = routes.find((r) => r.es === pathname || r.en === pathname);
  if (match) return targetLocale === "es" ? match.es : match.en;
  return targetLocale === "es" ? "/" : "/en";
}

export function localeFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}
