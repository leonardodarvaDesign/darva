import type { Metadata } from "next";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import AboutHero from "@/src/components/sections/AboutHero";
import AboutStory from "@/src/components/sections/AboutStory";
import AboutExperience from "@/src/components/sections/AboutExperience";
import AboutExpertise from "@/src/components/sections/AboutExpertise";
import AboutPerspectives from "@/src/components/sections/AboutPerspectives";
import AboutPurpose from "@/src/components/sections/AboutPurpose";
import AboutMission from "@/src/components/sections/AboutMission";
import AboutValues from "@/src/components/sections/AboutValues";
import AboutFounder from "@/src/components/sections/AboutFounder";
import AboutPeople from "@/src/components/sections/AboutPeople";
import AboutCommitment from "@/src/components/sections/AboutCommitment";
import AboutCta from "@/src/components/sections/AboutCta";

// SEO: título da aba, descrição e palavras-chave para os buscadores.
export const metadata: Metadata = {
  title: "About Us | Built from Logistics Experience | DARVA Smart Logistics",
  description:
    "Discover the story behind DARVA Smart Logistics. Built on over 12 years of real-world logistics experience, our technology empowers operators and their workforce.",
  keywords: [
    "Logistics Technology Company",
    "Logistics Management Platform",
    "UK Logistics Software",
    "Outsourced Logistics Management",
    "Logistics Industry Expertise",
    "Logistics Technology Solutions",
  ],
};

// Os textos de cada seção ficam no arquivo da própria seção, em
// src/components/sections/.
export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutExperience />
        <AboutExpertise />
        <AboutPerspectives />
        <AboutPurpose />
        <AboutMission />
        <AboutValues />
        <AboutFounder />
        <AboutPeople />
        <AboutCommitment />
        <AboutCta />
      </main>
      <Footer />
    </>
  );
}
