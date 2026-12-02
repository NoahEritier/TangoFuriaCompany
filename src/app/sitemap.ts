import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangofuriacompany.com";

/**
 * lastModified fijo por ruta (fecha real del último cambio de contenido
 * relevante), no new Date() en cada build — eso le hacía creer a Google
 * que todo cambiaba todos los días, una señal que termina ignorando.
 * Actualizar la fecha a mano cuando el contenido de esa ruta cambie de
 * verdad (temporada, elenco, hitos, etc.). Cada fila es un par ES/EN —
 * ver components/layout/nav-links.ts para la misma tabla de rutas.
 */
const routes: { es: string; en: string; lastModified: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { es: "", en: "/en", lastModified: "2026-12-02", changeFrequency: "weekly" },
  { es: "/espectaculos", en: "/en/shows", lastModified: "2026-12-02", changeFrequency: "weekly" },
  { es: "/elenco", en: "/en/cast", lastModified: "2026-09-04", changeFrequency: "monthly" },
  { es: "/historia", en: "/en/history", lastModified: "2026-12-02", changeFrequency: "monthly" },
  { es: "/talleres", en: "/en/workshops", lastModified: "2026-12-02", changeFrequency: "monthly" },
  { es: "/contacto", en: "/en/contact", lastModified: "2026-12-02", changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => [
    {
      url: `${siteUrl}${route.es}`,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      alternates: { languages: { es: `${siteUrl}${route.es}`, en: `${siteUrl}${route.en}` } },
    },
    {
      url: `${siteUrl}${route.en}`,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      alternates: { languages: { es: `${siteUrl}${route.es}`, en: `${siteUrl}${route.en}` } },
    },
  ]);
}
