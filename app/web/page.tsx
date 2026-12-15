import type { Metadata } from "next";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import SolutionsPage, {
  type SolutionFeature,
} from "@/src/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "DARVA Web | Smart Logistics",
  description:
    "Manage recruitment, workforce, scheduling, fleet and finance from one web platform.",
};

// ============================================================================
//  CONTEÚDO DA PÁGINA WEB — edite os textos entre aspas.
//  Estrutura inicial (rascunho): textos e imagens serão refinados depois.
// ============================================================================

const FEATURES: SolutionFeature[] = [
  {
    eyebrow: "Recruitment",
    title: "Hire and onboard contractors faster",
    description:
      "Track every candidate from application to first day, with documents, checks and onboarding steps in one place.",
    bullets: [
      "Candidate pipeline and status tracking",
      "Digital onboarding and document collection",
      "Right-to-work and licence checks",
    ],
    image: "/web/Recruitment.png",
    imageAlt: "DARVA recruitment dashboard",
  },
  {
    eyebrow: "Workforce",
    title: "Your entire workforce at a glance",
    description:
      "Profiles, documents, performance and availability for every contractor, always up to date.",
    image: "/web/workforce.png",
    imageAlt: "DARVA workforce management screen",
  },
  {
    eyebrow: "Schedule",
    title: "Plan rotas without the spreadsheets",
    description:
      "Build and share schedules, manage availability and keep every route covered.",
    image: "/web/Schedule.png",
    imageAlt: "DARVA scheduling screen",
  },
  {
    eyebrow: "Fleet",
    title: "Keep every vehicle on the road",
    description:
      "Inspections, damage reports, maintenance and hire agreements for your whole fleet.",
    image: "/web/Fleet.png",
    imageAlt: "DARVA fleet management screen",
  },
  {
    eyebrow: "Finance",
    title: "Invoices and payments, simplified",
    description:
      "Generate invoices, handle disputes and keep a clear view of every payment.",
    image: "/web/Finance.png",
    imageAlt: "DARVA finance and invoices screen",
  },
];

export default function WebPage() {
  return (
    <>
      <Header />
      <main>
        <SolutionsPage
          variant="web"
          eyebrow="DARVA Web"
          title="Manage your entire operation from one platform"
          description="From recruitment to finance, every department connected in a single web platform built for logistics."
          features={FEATURES}
        />
      </main>
      <Footer />
    </>
  );
}
