import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { HeroA } from "@/components/marketing/inicio/hero-a";
import { RepertoireA } from "@/components/marketing/inicio/repertoire-a";
import { CompanyA } from "@/components/marketing/inicio/company-a";
import { GalleryA } from "@/components/marketing/inicio/gallery-a";
import { BookingSectionA } from "@/components/marketing/contacto/booking-section-a";

export const metadata: Metadata = {
  description:
    "Tango Furia Company is a stage tango company from Mar del Plata, Argentina, directed by Emmanuel Marín with co-direction by Lola Gutiérrez Rey. Home season at Teatro Municipal Colón and international tours.",
  alternates: { canonical: "/en", languages: { es: "/", en: "/en" } },
};

export default function HomeEn() {
  return (
    <>
      <HeaderA />
      <HeroA locale="en" />
      <RepertoireA locale="en" />
      <CompanyA locale="en" />
      <GalleryA locale="en" />
      <BookingSectionA locale="en" />
      <FooterA />
    </>
  );
}
