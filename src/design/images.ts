/**
 * Real company photography — no stock, no placeholders. Mapped to
 * semantic keys so section components don't hardcode filenames.
 * Everything else (cast portraits, history archive, workshop photos) is
 * still owed by the client — see PlaceholderImage usages for those.
 *
 * Lote entregado 2026-12-02 — reemplaza por completo el lote anterior
 * (handoff de diseño + capturas de Instagram Stories), que quedó sin uso
 * en el sitio. Fotografía de calidad alta, sin metadatos de fecha/lugar/
 * evento verificados — por eso se usan solo en secciones que no afirman
 * un hito puntual (Galería, Compañía, Hero, Repertorio). No se asignaron
 * a Historia ni a Talleres: habría que confirmar con el cliente a qué
 * hito o clase corresponde cada una antes de ponerle ese rótulo
 * específico.
 */
export const photo = {
  coupleWindowGuitar: "/images/couple-window-guitar.webp", // pareja central, ventana, guitarra colgada — retrato 3:4
  coupleWindowSeated: "/images/couple-window-seated.webp", // pareja sentada en el vano de la ventana — retrato 3:4
  stageDipBrick: "/images/stage-dip-brick.webp", // pareja, quebrada, pared de ladrillo naranja, mesas rojas — retrato 3:4
  ensemblePastelKicks: "/images/ensemble-pastel-kicks.webp", // elenco en escena, vestuario a cuadros/pastel, luz azul — retrato 3:4
  ensembleBlackLiftsBrick: "/images/ensemble-black-lifts-brick.webp", // elenco grande, levantadas, pared de ladrillo roja — retrato 3:4
  coupleEmbraceBlueCredit: "/images/couple-embrace-blue-credit.webp", // pareja, abrazo, luz azul — retrato 3:4, foto créditada "© Ximena Lawrie", mantener el crédito si se usa a pantalla completa
  awardsCeremony: "/images/awards-ceremony.webp", // entrega de premio/distinción, salón de eventos — horizontal 3:2
  venueCrestPerformance: "/images/venue-crest-performance.webp", // elenco bailando, salón con escudo en la pared — horizontal 3:2
  venueCrestLineup: "/images/venue-crest-lineup.webp", // elenco en línea, saludo final, mismo salón con escudo — horizontal 3:2
} as const;
