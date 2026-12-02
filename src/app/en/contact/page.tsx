import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { FaqA } from "@/components/marketing/contacto/faq-a";
import { BookingSectionA } from "@/components/marketing/contacto/booking-section-a";
import { color, font } from "@/design/tokens";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Contact",
  description: "FAQ, Teatro Municipal Colón location, and international booking for Tango Furia Company.",
  alternates: { canonical: "/en/contact", languages: { es: "/contacto", en: "/en/contact" } },
  ...pageOgImage(photo.stageDipBrick, "Tango Furia Company on stage"),
};

export default function ContactPage() {
  return (
    <>
      <HeaderA />
      <div className="px-6 md:px-14 pt-14 pb-8 md:pt-20 md:pb-10" style={{ background: color.noche, color: color.hueso }}>
        <h1 style={{ margin: 0, fontFamily: font.display, fontWeight: 320, fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.04, letterSpacing: "-.01em" }}>
          Contact
        </h1>
      </div>
      <BookingSectionA locale="en" />
      <FaqA locale="en" />
      <FooterA />
    </>
  );
}
