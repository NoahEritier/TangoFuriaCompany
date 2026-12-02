import type { Metadata } from "next";

/** Open Graph image por página, en vez de reusar siempre la misma del layout raíz. */
export function pageOgImage(src: string, alt: string): Pick<Metadata, "openGraph" | "twitter"> {
  const image = { url: src, width: 1200, height: 800, alt };
  return {
    openGraph: { images: [image] },
    twitter: { images: [src] },
  };
}
