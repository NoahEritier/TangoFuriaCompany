"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { color, font } from "@/design/tokens";
import { milestones } from "@/content/history";
import type { Locale } from "@/components/layout/nav-links";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { Reveal } from "@/components/ui/reveal";

const monthNames = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

const copy = {
  es: {
    heading: "Historia",
    subtitle: "Veinte años de trayectoria escénica en Mar del Plata, condensados en los hitos verificados de la compañía: torneos, estrenos, premios y las primeras giras internacionales.",
    openLabel: "Archivo abierto · −",
    closedLabel: "Archivo de prensa · +",
    archiveLabel: "Archivo de prensa",
    photoPending: "Foto de archivo — pendiente",
    nodeAriaLabel: (year: string, title: string) => `Ver hito ${year}: ${title}`,
  },
  en: {
    heading: "History",
    subtitle: "Twenty years on stage in Mar del Plata, distilled into the company's verified milestones: championships, premieres, awards, and its first international tours.",
    openLabel: "Archive open · −",
    closedLabel: "Press archive · +",
    archiveLabel: "Press archive",
    photoPending: "Archive photo — pending",
    nodeAriaLabel: (year: string, title: string) => `View milestone ${year}: ${title}`,
  },
};

/** "2025-01-11" -> { year: "2025", precise: "11 de enero" }; "2020" -> { year: "2020", precise: null }. */
function parseMilestoneDate(date: string, locale: Locale): { year: string; precise: string | null } {
  const names = monthNames[locale];
  const [year, month, day] = date.split("-");
  if (!month) return { year, precise: null };
  const monthName = names[Number(month) - 1];
  if (locale === "en") return { year, precise: day ? `${monthName} ${Number(day)}` : monthName };
  return { year, precise: day ? `${Number(day)} de ${monthName}` : monthName };
}

function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServer() {
  return false;
}

/**
 * Dirección 1a — Noche (fondo hueso, la única página clara del sitio).
 * Línea de tiempo interactiva: un hilo central se "dibuja" a medida que
 * se scrollea la sección (progreso aproximado por posición del wrapper
 * en el viewport, no por hito individual — con hitos de altura variable
 * al expandirse, una medición exacta por ítem no vale la complejidad
 * extra). Cada hito se expande al hacer hover (mouse) o foco/tap
 * (teclado y mobile), revelando la descripción completa y la foto de
 * archivo — sigue sin haber fotos reales por hito (ver placeholder), así
 * que no se le asigna una foto real a un hito puntual sin confirmar con
 * el cliente a cuál corresponde.
 */
export function TimelineA({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getReducedMotionServer);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    let frame: number;
    function measure() {
      const rect = wrapper!.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const raw = rect.height > 0 ? (viewportCenter - rect.top) / rect.height : 0;
      setProgress(Math.min(1, Math.max(0, raw)));
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const total = milestones.length;
  const currentIndex = progress <= 0 ? 0 : Math.min(total, Math.max(1, Math.ceil(progress * total)));
  const currentYear = parseMilestoneDate(milestones[Math.max(0, currentIndex - 1)].date, locale).year;
  const fillPercent = Math.round(progress * 100);

  function toggle(id: string) {
    setActiveId((cur) => (cur === id ? null : id));
  }

  return (
    <div className="px-6 md:px-14 lg:px-20 py-20 md:py-28" style={{ background: color.hueso, color: color.noche }}>
      <div className="mx-auto max-w-[1100px]">
        <h1
          style={{
            margin: 0,
            fontFamily: font.display,
            fontWeight: 320,
            fontSize: "clamp(32px, 4.5vw, 50px)",
            lineHeight: 1.02,
            letterSpacing: "-.01em",
            color: color.noche,
          }}
        >
          {t.heading}
        </h1>
        <p style={{ margin: "26px 0 0", maxWidth: 640, fontFamily: font.body, fontSize: 16, lineHeight: 1.7, color: "rgba(27,21,18,.65)" }}>
          {t.subtitle}
        </p>

        <div
          className="hidden sm:flex"
          style={{ position: "sticky", top: 16, zIndex: 20, justifyContent: "flex-end", marginTop: 32, marginBottom: -28, pointerEvents: "none" }}
        >
          <div
            style={{
              pointerEvents: "auto",
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              background: "rgba(243,237,228,.92)",
              border: "1px solid rgba(27,21,18,.14)",
              padding: "8px 14px",
              fontFamily: font.nav,
              fontSize: 10.5,
              letterSpacing: ".16em",
              textTransform: "uppercase",
              color: "rgba(27,21,18,.55)",
            }}
          >
            <span style={{ fontFamily: font.display, fontWeight: 320, fontSize: 15, color: color.estrella }}>{currentYear}</span>
            <span style={{ width: 56, height: 1, background: "rgba(27,21,18,.14)", position: "relative", overflow: "hidden", display: "inline-block" }}>
              <span
                style={{
                  position: "absolute",
                  inset: "0 auto 0 0",
                  width: `${fillPercent}%`,
                  background: color.furia,
                  transition: reducedMotion ? "none" : "width .25s ease-out",
                }}
              />
            </span>
            <span style={{ color: color.noche, fontVariantNumeric: "tabular-nums" }}>
              {String(currentIndex).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div ref={wrapperRef} className="relative" style={{ marginTop: 44, padding: "16px 0 8px" }}>
          <div className="absolute top-0 bottom-0 left-[11px] md:left-1/2 md:-translate-x-1/2" style={{ width: 1, background: "rgba(27,21,18,.14)" }} aria-hidden />
          <div
            className="absolute top-0 left-[11px] md:left-1/2 md:-translate-x-1/2"
            style={{
              width: 1.5,
              height: `${fillPercent}%`,
              background: color.furia,
              transition: reducedMotion ? "none" : "height .2s ease-out",
            }}
            aria-hidden
          />

          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "clamp(40px, 5vw, 64px)" }}>
            {milestones.map((m, i) => {
              const isOdd = i % 2 === 0;
              const { year, precise } = parseMilestoneDate(m.date, locale);
              const isActive = activeId === m.id;
              const title = locale === "es" ? m.title : m.titleEn;
              const description = locale === "es" ? m.description : m.descriptionEn;

              const contentClass = `col-start-2 row-start-1 ${isOdd ? "md:col-start-1 md:text-right md:pr-7" : "md:col-start-3 md:pl-7"}`;
              const nodeColClass = `col-start-1 row-start-1 row-span-2 md:row-span-1 md:col-start-2 flex justify-center pt-1.5`;
              const mediaClass = `col-start-2 row-start-2 mt-4 md:mt-0 md:row-start-1 flex ${
                isOdd ? "md:col-start-3 md:pl-7 md:justify-start" : "md:col-start-1 md:pr-7 md:justify-end"
              }`;

              return (
                <Reveal
                  key={m.id}
                  as="li"
                  delay={Math.min(i * 40, 240)}
                  className="grid grid-cols-[24px_1fr] md:grid-cols-[1fr_64px_1fr] gap-x-4 md:gap-x-0 relative"
                >
                    <div className={contentClass}>
                      <button
                        type="button"
                        onClick={() => toggle(m.id)}
                        onMouseEnter={() => setActiveId(m.id)}
                        onMouseLeave={() => setActiveId((cur) => (cur === m.id ? null : cur))}
                        onFocus={() => setActiveId(m.id)}
                        onBlur={() => setActiveId((cur) => (cur === m.id ? null : cur))}
                        aria-expanded={isActive}
                        className="w-full text-left"
                        style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit", color: "inherit" }}
                      >
                        <div className={`flex items-baseline gap-3 ${isOdd ? "md:flex-row-reverse" : ""}`}>
                          <span style={{ fontFamily: font.display, fontWeight: 320, fontSize: "clamp(26px, 2.6vw, 32px)", lineHeight: 1, color: isActive ? color.furia : color.estrella, transition: "color .3s" }}>
                            {year}
                          </span>
                          {precise && (
                            <span style={{ fontFamily: font.body, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(27,21,18,.4)" }}>
                              {precise}
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            marginTop: 10,
                            fontFamily: font.display,
                            fontWeight: 320,
                            fontSize: "clamp(19px, 2vw, 23px)",
                            lineHeight: 1.2,
                            color: isActive ? color.furia : color.noche,
                            transition: "color .25s",
                          }}
                        >
                          {title}
                        </div>
                        <p
                          className={isActive ? "" : "line-clamp-1"}
                          style={{ margin: "8px 0 0", fontFamily: font.body, fontSize: 14, lineHeight: 1.6, color: isActive ? "rgba(27,21,18,.75)" : "rgba(27,21,18,.5)" }}
                        >
                          {description}
                        </p>
                        <span
                          style={{
                            display: "inline-block",
                            marginTop: 10,
                            fontFamily: font.nav,
                            fontSize: 10,
                            letterSpacing: ".16em",
                            textTransform: "uppercase",
                            color: isActive ? color.furia : "rgba(27,21,18,.4)",
                            transition: "color .25s",
                          }}
                        >
                          {isActive ? t.openLabel : t.closedLabel}
                        </span>
                      </button>
                    </div>

                    <div className={nodeColClass} style={{ position: "relative", zIndex: 10 }}>
                      <button
                        type="button"
                        aria-label={t.nodeAriaLabel(year, title)}
                        onClick={() => toggle(m.id)}
                        style={{
                          position: "relative",
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: isActive ? color.furia : color.hueso,
                          border: `1.5px solid ${color.furia}`,
                          padding: 0,
                          cursor: "pointer",
                          transform: isActive && !reducedMotion ? "scale(1.35)" : "scale(1)",
                          transition: reducedMotion ? "none" : "transform .35s cubic-bezier(.22,1,.36,1), background-color .3s",
                        }}
                      >
                        {isActive && !reducedMotion && (
                          <span
                            className="animate-[tfNodePulse_2.2s_ease-out_infinite]"
                            style={{ position: "absolute", inset: -7, borderRadius: "50%", border: `1px solid ${color.furia}` }}
                            aria-hidden
                          />
                        )}
                      </button>
                    </div>

                    <div className={mediaClass}>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateRows: isActive ? "1fr" : "0fr",
                          opacity: isActive ? 1 : 0,
                          transform: isActive ? "translateY(0) scale(1)" : "translateY(8px) scale(.98)",
                          transition: reducedMotion
                            ? "opacity .2s"
                            : "grid-template-rows .45s cubic-bezier(.22,1,.36,1), opacity .38s ease, transform .45s cubic-bezier(.22,1,.36,1)",
                          width: "100%",
                          maxWidth: 320,
                        }}
                      >
                        <div style={{ overflow: "hidden" }}>
                          <div style={{ background: "#EAE1D3", border: "1px solid rgba(27,21,18,.14)", padding: "10px 10px 12px", position: "relative" }}>
                            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: color.furia }} />
                            <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
                              <PlaceholderImage fill dark={false} label={t.photoPending} className="grayscale sepia-[.15] contrast-110" />
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontFamily: font.nav, fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(27,21,18,.5)" }}>
                              <span>{t.archiveLabel}</span>
                              <span style={{ color: color.estrella, fontVariantNumeric: "tabular-nums" }}>
                                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
