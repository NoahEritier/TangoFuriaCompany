/**
 * Real company photography — no stock, no placeholders. Mapped to
 * semantic keys so section components don't hardcode filenames.
 * Everything else (cast portraits, history archive, workshop photos) is
 * still owed by the client — see PlaceholderImage usages for those.
 */
export const photo = {
  // Primer lote (handoff de diseño)
  ensembleStudioLift: "/images/Tango-Furia-1.webp", // full cast, studio, lift pose
  coupleDramatic: "/images/whatsapp_image_2026-01-16_at_10.51.18_0.webp", // lead couple, vertical
  onStageWithMusicians: "/images/Furia-Triunfal-1024x671.webp", // live performance, red stage
  ensembleGreenFormation: "/images/Tango-furia-1200x802.webp", // studio, green dresses
  onStageBluePyramid: "/images/tangofuria-300x200.webp", // stage, blue light, pyramid

  // Segundo lote — capturas de Instagram Stories, recortadas (se les quitó
  // la interfaz de IG: contador de historia, avatares, ícono de mute) con
  // sharp antes de subirlas. Todas panorámicas (~2.65:1).
  ensembleGreenFormal: "/images/ensemble-green-formal.jpg", // elenco en escena, vestidos verdes, formación amplia
  vintageLinePastel: "/images/vintage-line-pastel.jpg", // número de época, vestidos pastel, pared de ladrillo
  vintageLineRedBrick: "/images/vintage-line-red-brick.jpg", // número de época, fila tomados de la mano, luz roja
  embraceRedBrick: "/images/embrace-red-brick.jpg", // pareja central, abrazo dramático, luz roja
  ensembleBlueLift: "/images/ensemble-blue-lift.jpg", // elenco en escena, luz azul
  dipDramatic: "/images/dip-dramatic.jpg", // pareja sola, quebrada dramática, fondo negro

  // Tercer lote (entregado 2026-12-02). Fotografía de calidad alta, sin
  // metadatos de fecha/lugar/evento verificados — por eso se usan solo en
  // secciones que no afirman un hito puntual (Instagram, reel, compañía).
  // No se asignaron a Historia ni a Talleres: habría que confirmar con el
  // cliente a qué hito o clase corresponde cada una antes de ponerle ese
  // rótulo específico (ver AUDITORÍA — sección fotos).
  coupleWindowGuitar: "/images/couple-window-guitar.webp", // pareja central, ventana, guitarra colgada
  coupleWindowSeated: "/images/couple-window-seated.webp", // pareja sentada en el vano de la ventana
  stageDipBrick: "/images/stage-dip-brick.webp", // pareja, quebrada, pared de ladrillo naranja, mesas rojas
  ensemblePastelKicks: "/images/ensemble-pastel-kicks.webp", // elenco en escena, vestuario a cuadros/pastel, luz azul
  ensembleBlackLiftsBrick: "/images/ensemble-black-lifts-brick.webp", // elenco grande, levantadas, pared de ladrillo roja
  coupleEmbraceBlueCredit: "/images/couple-embrace-blue-credit.webp", // pareja, abrazo, luz azul — foto créditada "© Ximena Lawrie", mantener el crédito si se usa a pantalla completa
  awardsCeremony: "/images/awards-ceremony.webp", // entrega de premio/distinción, salón de eventos
  venueCrestPerformance: "/images/venue-crest-performance.webp", // elenco bailando, salón con escudo en la pared
  venueCrestLineup: "/images/venue-crest-lineup.webp", // elenco en línea, saludo final, mismo salón con escudo
} as const;
