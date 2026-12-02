import { font } from "@/design/tokens";

/**
 * El sitio es 100% español por ahora (ver README). Antes había un
 * selector ES/EN donde "EN" no hacía nada al clickearlo — confuso para
 * cualquier visitante real, sobre todo dado el público internacional
 * genuino de la compañía (India, Polonia). Se deja un indicador simple,
 * no interactivo, hasta que exista contenido real en inglés para activar
 * un toggle de verdad.
 */
export function LangToggle({ borderColor, textColor }: { borderColor: string; textColor: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        padding: "8px 12px",
        border: `1px solid ${borderColor}`,
        color: textColor,
        fontFamily: font.nav,
        fontSize: 10.5,
        letterSpacing: ".2em",
        textTransform: "uppercase",
      }}
    >
      ES
    </div>
  );
}
