import type { Metadata } from "next";
import { HeaderA } from "@/components/marketing/header-a";
import { FooterA } from "@/components/marketing/footer-a";
import { TimelineA } from "@/components/marketing/historia/timeline-a";
import { TourA } from "@/components/marketing/historia/tour-a";
import { PressA } from "@/components/marketing/historia/press-a";
import { photo } from "@/design/images";
import { pageOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "History",
  description: "Verified milestones of Tango Furia Company: championships, premieres, awards, and the international tours that took the Mar del Plata company to India and Poland.",
  alternates: { canonical: "/en/history", languages: { es: "/historia", en: "/en/history" } },
  ...pageOgImage(photo.awardsCeremony, "Tango Furia Company award ceremony"),
};
export default function HistoryPage() {
  return (
    <>
      <HeaderA />
      <TimelineA locale="en" />
      <TourA locale="en" />
      <PressA locale="en" />
      <FooterA />
    </>
  );
}
