import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { WorkshopsA } from "@/components/marketing/talleres/workshops-a";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Workshops",
  description: "Tango workshops and masterclasses taught by the Tango Furia Company cast in Mar del Plata.",
  alternates: { canonical: "/en/workshops", languages: { es: "/talleres", en: "/en/workshops" } },
  ...pageOgImage(photo.ensemblePastelKicks, "Tango Furia Company cast on stage"),
};
export default function WorkshopsPage() {
  return (
    <>
      <HeaderA />
      <WorkshopsA locale="en" />
      <FooterA />
    </>
  );
}
