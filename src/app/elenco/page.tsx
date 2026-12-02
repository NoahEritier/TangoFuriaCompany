import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { CastGridA } from "@/components/marketing/elenco/cast-grid-a";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Elenco",
  description:
    "Dirección artística, co-dirección y voz en vivo de Tango Furia Company, la compañía de tango escénico de Mar del Plata.",
  ...pageOgImage(photo.venueCrestLineup, "Elenco de Tango Furia Company saludando al final de una función"),
};
export default function ElencoPage() {
  return (
    <>
      <HeaderA />
      <CastGridA />
      <FooterA />
    </>
  );
}
