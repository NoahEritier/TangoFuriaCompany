"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { localeFromPathname } from "@/components/layout/nav-links";

/**
 * Corrige <html lang="..."> en el cliente según la ruta (/en/* -> "en").
 * El root layout no puede variar <html> por ruta sin forzar todo el sitio
 * a renderizado dinámico (ver nota en layout.tsx) — este ajuste corre
 * después de la hidratación, el HTML servido sigue diciendo "es" en el
 * primer byte, que es el motivo real por el que no se puede hacer en SSR
 * sin ese costo. Los crawlers igual encuentran el idioma correcto por
 * `alternates.languages` en cada metadata de página.
 */
export function HtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = localeFromPathname(pathname);
  }, [pathname]);

  return null;
}
