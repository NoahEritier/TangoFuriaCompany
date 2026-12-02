import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { RepertoireA } from "@/components/marketing/espectaculos/repertoire-a";
import { SeasonA } from "@/components/marketing/espectaculos/season-a";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Shows",
  description: "Repertoire and season calendar for Tango Furia Company at Teatro Municipal Colón, Mar del Plata.",
  alternates: { canonical: "/en/shows", languages: { es: "/espectaculos", en: "/en/shows" } },
  ...pageOgImage(photo.ensembleBlackLiftsBrick, "Tango Furia Company cast on stage"),
};
export default function ShowsPage() {
  return (
    <>
      <HeaderA />
      <RepertoireA locale="en" />
      <SeasonA locale="en" />
      <FooterA />
    </>
  );
}
