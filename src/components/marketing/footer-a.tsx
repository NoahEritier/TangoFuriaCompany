"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { color, font } from "@/design/tokens";
import { siteConfig } from "@/content/site";
import { navLinksFor, routes, localeFromPathname } from "@/components/layout/nav-links";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "./newsletter-form";

const col = { fontSize: 11, letterSpacing: ".24em", textTransform: "uppercase" as const, color: color.estrella, marginBottom: 22, fontFamily: font.nav };
const link = { color: "rgba(243,237,228,.8)", fontSize: 15, transition: "color .25s" };

const copy = {
  es: {
    company: "Compañía",
    public: "Público",
    tickets: "Entradas y funciones",
    faq: "Preguntas frecuentes",
    newsletter: "Newsletter",
    emailPlaceholder: "Tu email",
    subscribe: "Suscribirme",
    subscribed: "Listo",
    siteBy: "Sitio por Codice.",
  },
  en: {
    company: "Company",
    public: "Visitors",
    tickets: "Tickets & shows",
    faq: "FAQ",
    newsletter: "Newsletter",
    emailPlaceholder: "Your email",
    subscribe: "Subscribe",
    subscribed: "Done",
    siteBy: "Site by Codice.",
  },
};

export function FooterA() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const t = copy[locale];
  const links = navLinksFor(locale);
  const ticketsHref = locale === "es" ? routes[1].es : routes[1].en;
  const faqHref = locale === "es" ? routes[5].es : routes[5].en;

  return (
    <footer style={{ padding: "80px 24px 36px", background: color.nocheDeep, color: color.hueso }} className="md:!px-16">
      <Reveal className="grid gap-14 pb-16 sm:grid-cols-2 md:grid-cols-3" style={{ maxWidth: 880 }}>
        <div className="min-w-0">
          <div style={col}>{t.company}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontFamily: font.body }}>
            {links.map((navLink) => (
              <Link key={navLink.href} href={navLink.href} className="hover:!text-[#F3EDE4]" style={link}>
                {navLink.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div style={col}>{t.public}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontFamily: font.body }}>
            <Link href={ticketsHref} className="hover:!text-[#F3EDE4]" style={link}>{t.tickets}</Link>
            <Link href={faqHref} className="hover:!text-[#F3EDE4]" style={link}>{t.faq}</Link>
            <span style={{ ...link, color: "rgba(243,237,228,.45)", fontSize: 13, lineHeight: 1.5 }}>
              {siteConfig.venue.name}
              <br />
              {siteConfig.venue.address}
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <div style={col}>{t.newsletter}</div>
          <NewsletterForm
            borderColor="rgba(243,237,228,.35)"
            textColor={color.hueso}
            placeholder={t.emailPlaceholder}
            submitLabel={t.subscribe}
            sentLabel={t.subscribed}
          />
          <div style={{ display: "flex", gap: 22, marginTop: 30, fontFamily: font.nav, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" }}>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:!text-[#F3EDE4]"
              style={{ color: "rgba(243,237,228,.7)", transition: "color .25s" }}
            >
              Instagram
            </a>
          </div>
        </div>
      </Reveal>

      <div className="border-t flex-col sm:flex-row" style={{ borderColor: "rgba(243,237,228,.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", gap: 8, fontFamily: font.body, fontSize: 12, color: "rgba(243,237,228,.4)" }}>
        <div>© {new Date().getFullYear()} Tango Furia Company. {t.siteBy}</div>
        <div>{siteConfig.company.city}</div>
      </div>
    </footer>
  );
}
