"use client";

import { useEffect } from "react";
import { color, font } from "@/design/tokens";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="px-6 md:px-14 lg:px-20 py-28 md:py-36"
      style={{ background: color.noche, color: color.hueso, minHeight: "100vh" }}
    >
      <Eyebrow marginBottom={14}>Error</Eyebrow>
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
        Se cortó la música un segundo
      </h1>
      <p style={{ margin: "22px 0 34px", maxWidth: 480, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(243,237,228,.7)" }}>
        Algo falló al cargar esta página. Podés intentar de nuevo.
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
        Reintentar
      </button>
    </div>
  );
}
