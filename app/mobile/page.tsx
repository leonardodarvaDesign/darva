import type { Metadata } from "next";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import MobileHero from "@/src/components/sections/MobileHero";
import ForContractors from "@/src/components/sections/ForContractors";
import OurImpact from "@/src/components/sections/OurImpact";
import SolutionsPage, {
  type SolutionFeature,
} from "@/src/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "DARVA Mobile | Smart Logistics",
  description:
    "Everything your contractors need in one mobile app: inspections, documents, invoices, bookings and more.",
};

// ============================================================================
//  CONTEÚDO DA PÁGINA MOBILE — edite os textos entre aspas.
//  Textos do topo (hero): src/components/sections/MobileHero.tsx
//  Estrutura inicial (rascunho): textos e imagens serão refinados depois.
// ============================================================================

const FEATURES: SolutionFeature[] = [
  {
    eyebrow: "Home",
    title: "Everything for the day, in one screen",
    description:
      "Tasks, schedules and important updates waiting for your contractors as soon as they open the app.",
    image: "/mobile/png/Home.png",
    imageAlt: "DARVA mobile app home screen",
  },
  {
    eyebrow: "Inspections",
    title: "Vehicle checks in minutes",
    description:
      "Guided inspections with photos, so every vehicle is checked before it leaves.",
    image: "/mobile/png/Inspection.png",
    imageAlt: "DARVA mobile vehicle inspection screen",
  },
  {
    eyebrow: "Damage reports",
    title: "Report damage on the spot",
    description:
      "Capture and send damage reports straight from the road, with photos and location.",
    image: "/mobile/png/Damage-Reports.png",
    imageAlt: "DARVA mobile damage report screen",
  },
  {
    eyebrow: "Documents",
    title: "Upload, manage and sign documents",
    description:
      "Keep documents up to date and sign agreements electronically, no paperwork needed.",
    image: "/mobile/png/Documents.png",
    imageAlt: "DARVA mobile documents screen",
  },
  {
    eyebrow: "Invoices",
    title: "Clear invoices, easy disputes",
    description:
      "Contractors can view every invoice and raise a dispute directly in the app.",
    image: "/mobile/png/Invoice.png",
    imageAlt: "DARVA mobile invoice screen",
  },
  {
    eyebrow: "Bookings",
    title: "Manage bookings and availability",
    description:
      "Book work, manage availability and see upcoming schedules at a glance.",
    image: "/mobile/png/Bookings.png",
    imageAlt: "DARVA mobile bookings screen",
  },
  {
    eyebrow: "Notifications",
    title: "Never miss an update",
    description:
      "Important updates, reminders and expiring documents delivered as notifications.",
    image: "/mobile/png/Notifications.png",
    imageAlt: "DARVA mobile notifications screen",
  },
];

export default function MobilePage() {
  return (
    <>
      <Header />
      <main>
        <SolutionsPage
          variant="mobile"
          hero={
            <>
              <MobileHero />
              <OurImpact />
              <ForContractors />
            </>
          }
          features={FEATURES}
        />
      </main>
      <Footer />
    </>
  );
}
