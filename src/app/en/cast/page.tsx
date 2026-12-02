import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { CastGridA } from "@/components/marketing/elenco/cast-grid-a";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Cast",
  description: "Artistic direction, co-direction and live vocals of Tango Furia Company, the stage tango company from Mar del Plata.",
  alternates: { canonical: "/en/cast", languages: { es: "/elenco", en: "/en/cast" } },
  ...pageOgImage(photo.venueCrestLineup, "Tango Furia Company cast taking a bow at the end of a show"),
};
export default function CastPage() {
  return (
    <>
      <HeaderA />
      <CastGridA locale="en" />
      <FooterA />
    </>
  );
}
