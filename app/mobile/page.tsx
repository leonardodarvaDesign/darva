import type { Metadata } from "next";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import MobileHero from "@/src/components/sections/MobileHero";
import ForContractors from "@/src/components/sections/ForContractors";
import ForManagers from "@/src/components/sections/ForManagers";
import AppCarousel from "@/src/components/sections/AppCarousel";

export const metadata: Metadata = {
  title: "DARVA Mobile | Smart Logistics",
  description:
    "Everything your contractors need in one mobile app: inspections, documents, invoices, bookings and more.",
};

// Textos e imagens de cada seção ficam no arquivo da própria seção, em
// src/components/sections/ (MobileHero, AppCarousel, ForContractors, ForManagers).
export default function MobilePage() {
  return (
    <>
      <Header />
      <main>
        <MobileHero />
        <AppCarousel />
        <ForContractors />
        <ForManagers />
      </main>
      <Footer />
    </>
  );
}
