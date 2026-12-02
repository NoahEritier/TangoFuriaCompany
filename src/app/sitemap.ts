import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangofuriacompany.com";

/**
 * lastModified fijo por ruta (fecha real del último cambio de contenido
 * relevante), no new Date() en cada build — eso le hacía creer a Google
 * que todo cambiaba todos los días, una señal que termina ignorando.
 * Actualizar la fecha a mano cuando el contenido de esa ruta cambie de
 * verdad (temporada, elenco, hitos, etc.).
 */
const routes: { path: string; lastModified: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", lastModified: "2026-12-02", changeFrequency: "weekly" },
  { path: "/espectaculos", lastModified: "2026-12-02", changeFrequency: "weekly" },
  { path: "/elenco", lastModified: "2026-09-04", changeFrequency: "monthly" },
  { path: "/historia", lastModified: "2026-12-02", changeFrequency: "monthly" },
  { path: "/talleres", lastModified: "2026-12-02", changeFrequency: "monthly" },
  { path: "/contacto", lastModified: "2026-12-02", changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
  }));
}
