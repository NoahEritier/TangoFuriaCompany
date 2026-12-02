"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { color, font } from "@/design/tokens";
import { localeFromPathname } from "@/components/layout/nav-links";
import { Eyebrow } from "@/components/ui/eyebrow";

const copy = {
  es: { eyebrow: "Error", heading: "Se cortó la música un segundo", body: "Algo falló al cargar esta página. Podés intentar de nuevo.", retry: "Reintentar" },
  en: { eyebrow: "Error", heading: "The music cut out for a second", body: "Something went wrong loading this page. You can try again.", retry: "Try again" },
};

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const t = copy[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="px-6 md:px-14 lg:px-20 py-28 md:py-36"
      style={{ background: color.noche, color: color.hueso, minHeight: "100vh" }}
    >
      <Eyebrow marginBottom={14}>{t.eyebrow}</Eyebrow>
      <h1
        style={{
          margin: 0,
          fontFamily: font.display,
          fontWeight: 320,
          fontSize: "clamp(32px, 5vw, 48px)",
          lineHeight: 1.04,
          letterSpacing: "-.01em",
        }}
      >
        {t.heading}
      </h1>
      <p style={{ margin: "22px 0 34px", maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.7)" }}>
        {t.body}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        style={{
          background: color.furia,
          color: color.hueso,
          border: 0,
          fontFamily: font.nav,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: ".18em",
          textTransform: "uppercase",
          padding: "16px 30px",
          cursor: "pointer",
        }}
      >
        {t.retry}
      </button>
    </div>
  );
}
