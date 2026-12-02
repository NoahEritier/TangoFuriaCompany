"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { font } from "@/design/tokens";
import { getAltPath, localeFromPathname } from "@/components/layout/nav-links";

/** Toggle real: navega a la versión en el otro idioma de la página actual (ver nav-links.ts). */
export function LangToggle({ borderColor, textColor }: { borderColor: string; textColor: string }) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const esHref = getAltPath(pathname, "es");
  const enHref = getAltPath(pathname, "en");

  const base = {
    padding: "8px 12px",
    cursor: "pointer",
    fontFamily: font.nav,
    fontSize: 10.5,
    letterSpacing: ".2em",
    textTransform: "uppercase" as const,
    transition: "opacity .3s",
  };

  return (
    <div style={{ display: "inline-flex", border: `1px solid ${borderColor}` }}>
      <Link href={esHref} style={{ ...base, color: textColor, opacity: locale === "es" ? 1 : 0.4 }}>
        ES
      </Link>
      <Link
        href={enHref}
        style={{ ...base, borderLeft: `1px solid ${borderColor}`, color: textColor, opacity: locale === "en" ? 1 : 0.4 }}
      >
        EN
      </Link>
    </div>
  );
}
