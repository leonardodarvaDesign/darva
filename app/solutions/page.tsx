import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import SolutionsPage, {
  type SolutionFeature,
} from "@/src/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "DARVA Smart Logistics",
  description:
    "Manage recruitment, workforce, scheduling, fleet and finance from one web platform.",
};

// ============================================================================
//  CONTEÚDO DA PÁGINA WEB — edite os textos entre aspas.
//  Estrutura inicial (rascunho): textos e imagens serão refinados depois.
// ============================================================================

// Ilustração de cada card: salve em public/solutions com o nome
// "<Nome>-Ilustra" em .svg, .png ou .webp (ex.: Fleet-Ilustra.svg). Enquanto
// o arquivo não existir, o card mostra um espaço reservado.
function ilustra(nome: string) {
  for (const extensao of ["svg", "png", "webp"]) {
    const arquivo = `${nome}-Ilustra.${extensao}`;
    const existe = existsSync(
      path.join(process.cwd(), "public", "solutions", arquivo),
    );
    if (existe) return `/solutions/${arquivo}`;
  }
  return undefined;
}

// Telas dos botões do Recruitment (pasta public/solutions/recruitment).
// tipo: "screen" = tela do sistema, "mobile" = celulares sem moldura,
// "plain" = imagem que já vem pronta, sem moldura nova.
function telaRecruitment(
  nome: string,
  width: number,
  height: number,
  kind: "screen" | "mobile" | "plain",
  alt: string,
) {
  return { src: `/solutions/recruitment/${nome}.png`, width, height, kind, alt };
}

const FEATURES: SolutionFeature[] = [
  {
    eyebrow: "Recruitment",
    illustration: ilustra("Recruit"),
    // Botões do modal "View More" (painel azul). "icon": perfil, dbs,
    // caminhao, contrato, carro, novo, livro, curso, avaliacao, documento,
    // pasta, recibo, carteira, painel ou check.
    buttons: [
      // Sem "slides" próprios: mostra as imagens gerais do Recruitment.
      { label: "Profile Creation", icon: "perfil" },
      {
        label: "Flex Creation",
        icon: "novo",
        slides: [
          telaRecruitment("flex01", 1488, 860, "screen", "Flex creation step in candidate onboarding"),
          telaRecruitment("flex02", 1947, 873, "mobile", "Flex account creation on the DARVA platform and app"),
        ],
      },
      {
        label: "DBS",
        icon: "dbs",
        slides: [
          telaRecruitment("DBS", 1979, 873, "mobile", "DBS check on the DARVA platform and app"),
        ],
      },
      {
        label: "Online Training",
        icon: "livro",
        slides: [
          telaRecruitment("amazon01", 1488, 860, "screen", "Amazon classroom training login details"),
          telaRecruitment("amazon02", 973, 873, "mobile", "Amazon classroom training in the DARVA app"),
        ],
      },
      {
        label: "Ride Along",
        icon: "caminhao",
        slides: [
          telaRecruitment("ride01", 917, 873, "mobile", "Ride along scheduling in the DARVA app"),
          telaRecruitment("ride02", 1488, 860, "screen", "Ride along details in candidate onboarding"),
          telaRecruitment("ride03", 1516, 873, "mobile", "Ride along candidate list and assessment in the DARVA app"),
        ],
      },
      {
        label: "Self Awareness",
        icon: "curso",
        slides: [
          telaRecruitment("self01", 1488, 860, "screen", "Self awareness results in candidate onboarding"),
          telaRecruitment("sef02", 1516, 873, "mobile", "Self awareness questionnaire in the DARVA app"),
        ],
      },
      {
        label: "SLA",
        icon: "contrato",
        slides: [
          telaRecruitment("sla01", 1488, 860, "screen", "SLA step in candidate onboarding"),
          telaRecruitment("sla02", 973, 873, "mobile", "Contract reading and signature in the DARVA app"),
        ],
      },
      {
        label: "Driver Assessment",
        icon: "avaliacao",
        slides: [
          telaRecruitment("DriverAss01", 1488, 860, "screen", "Driver assessment booking"),
          telaRecruitment("DriverAss02", 1516, 873, "mobile", "Driver assessment and vehicle booking in the DARVA app"),
        ],
      },
      {
        label: "Vehicle Collection",
        icon: "carro",
        slides: [
          telaRecruitment("VehicleCollection01", 1488, 860, "screen", "Vehicle collection step in candidate onboarding"),
          telaRecruitment("VehicleCollection02", 1488, 833, "plain", "Maintenance and van swap booking screen"),
        ],
      },
    ],
    // Texto antigo do modal (não aparece mais quando há "buttons").
    details: [
      {
        title: "Candidate pipeline and status tracking",
        items: [
          "Drive Licence",
          "Right-to-work",
          "Bank Statement",
          "Address Proof",
          "Profile Photo",
          "Personal Information",
          "Employment Status",
          "National Insurance Number",
          "Vehicle documents",
        ],
      },
    ],
    title: "Hire and onboard contractors faster",
    description:
      "Track every candidate from application to first day, with documents, checks and onboarding steps in one place.",
    bullets: [
      "Candidate pipeline and status tracking",
      "Digital onboarding and document collection",
      "Right-to-work and licence checks",
    ],
    dark: true, // fundo escuro #0B1D1F
    cta: true, // botão "Book a Free Demo" no fim do texto
    image: "/web/Recruitment.png",
    imageAlt: "DARVA recruitment dashboard",
    // Imagens que se revezam neste bloco (na ordem).
    slides: [
      { src: "/web/Recruitment.png", alt: "DARVA recruitment dashboard" },
      {
        src: "/web/Recruitment-Sidemenu.png",
        alt: "DARVA candidate onboarding side menu",
        height: 1302,
      },
      {
        src: "/solutions/mobileRecruit.png",
        alt: "DARVA app onboarding screens on mobile",
        kind: "mobile",
        width: 1495,
        height: 875,
      },
    ],
  },
  {
    eyebrow: "Workforce",
    illustration: ilustra("Workforce"),
    title: "Your entire workforce at a glance",
    description:
      "Profiles, documents, performance and availability for every contractor, always up to date.",
    bullets: [
      "Complete contractor profiles with personal, tax, bank and right-to-work details",
      "Documents organised by type, with expiry dates and upload history",
      "Driver invoices with weekly earnings, payment status and action log",
      "Wallets to manage contractor charges, advances and deductions",
    ],
    // Botões do modal: "slide" mostra aquela imagem (0 = a primeira).
    buttons: [
      { label: "Workforce Overview", icon: "painel", slide: 0 },
      { label: "Contractor Profile", icon: "perfil", slide: 1 },
      { label: "Documents", icon: "pasta", slide: 2 },
      { label: "Driver Invoices", icon: "recibo", slide: 3 },
      { label: "Wallets", icon: "carteira", slide: 4 },
    ],
    image: "/web/workforce.png",
    imageAlt: "DARVA workforce management screen",
    // Imagens que se revezam neste bloco (na ordem).
    // "recorte": tira a moldura preta que vem desenhada nestas imagens.
    slides: [
      { src: "/web/workforce.png", alt: "DARVA workforce management screen" },
      {
        src: "/solutions/workforce-Perfil.png",
        alt: "DARVA contractor profile details",
        width: 1510,
        height: 881,
        recorte: 15,
      },
      {
        src: "/solutions/Documents.png",
        alt: "DARVA contractor documents",
        width: 1504,
        height: 875,
        recorte: 11,
      },
      {
        src: "/solutions/Driver Invoices.png",
        alt: "DARVA driver invoices",
        width: 1504,
        height: 875,
        recorte: 11,
      },
      {
        src: "/solutions/Wallets.png",
        alt: "DARVA contractor wallet with charges and deductions",
        width: 1504,
        height: 875,
        recorte: 11,
      },
    ],
  },
  {
    eyebrow: "Schedule",
    illustration: ilustra("Schedule"),
    title: "Plan rotas without the spreadsheets",
    description:
      "Build and share schedules, manage availability and keep every route covered.",
    buttons: [
      { label: "Schedule Availability", icon: "calendario", slide: 0 },
      { label: "Manage Team Member", icon: "perfil", slide: 1 },
      { label: "Daily Tasks", icon: "avaliacao", slide: 2 },
    ],
    slides: [
      { src: "/web/Schedule.png", alt: "DARVA services schedule screen" },
      {
        src: "/web/Schedule-sidemenu.png",
        alt: "DARVA schedule with the driver details panel open",
      },
      {
        src: "/solutions/schedule/schedule003.png",
        alt: "Availability, daily tasks and check-in screens in the DARVA app",
        kind: "mobile",
        width: 1891,
        height: 873,
      },
    ],
  },
  {
    eyebrow: "Fleet",
    illustration: ilustra("Fleet"),
    title: "Keep every vehicle on the road",
    description:
      "Inspections, damage reports, maintenance and hire agreements for your whole fleet.",
    // Cada botão mostra só as próprias imagens (pasta public/solutions/fleet).
    buttons: [
      {
        label: "Inspection",
        icon: "avaliacao",
        slides: [
          {
            src: "/solutions/fleet/inspections01.png",
            alt: "Vehicle inspection steps in the DARVA app",
            kind: "mobile",
            width: 1516,
            height: 873,
          },
          {
            src: "/solutions/fleet/Inspection02.png",
            alt: "Vehicle inspection review and result in the DARVA app",
            kind: "mobile",
            width: 1516,
            height: 873,
          },
        ],
      },
      {
        label: "App Damage Report",
        icon: "celular",
        slides: [
          {
            src: "/solutions/fleet/Damage-Mobile.png",
            alt: "Vehicle damage reports in the DARVA app",
            kind: "mobile",
            width: 1516,
            height: 873,
          },
        ],
      },
      {
        label: "Web Damage Report",
        icon: "painel",
        slides: [
          {
            src: "/solutions/fleet/Damage-Web.png",
            alt: "Vehicle damage reports on the DARVA platform",
            kind: "mobile",
            width: 2143,
            height: 1066,
          },
        ],
      },
      {
        label: "Hire Agreement",
        icon: "contrato",
        slides: [
          {
            src: "/solutions/fleet/HireAgreement001.01.png",
            alt: "Vehicle condition report with damage assessment on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 1034,
          },
        ],
      },
    ],
  },
  {
    eyebrow: "Finance",
    illustration: ilustra("Finance"),
    title: "Invoices and payments, simplified",
    description:
      "Generate invoices, handle disputes and keep a clear view of every payment.",
    // Cada botão mostra só as próprias imagens (pasta public/solutions/finance).
    buttons: [
      {
        label: "Manage Invoices",
        icon: "painel",
        slides: [
          { src: "/web/Finance.png", alt: "DARVA invoices screen" },
          { src: "/web/Finance-Invoices.png", alt: "DARVA review invoices screen" },
        ],
      },
      {
        label: "Invoice Mobile",
        icon: "celular",
        slides: [
          {
            src: "/solutions/finance/Mobile-Invoices.png",
            alt: "Invoices, payment summary and disputes in the DARVA app",
            kind: "mobile",
            width: 1516,
            height: 873,
          },
        ],
      },
      {
        label: "Payment",
        icon: "carteira",
        slides: [
          {
            src: "/solutions/finance/Payment 01.png",
            alt: "DARVA payment types screen",
            kind: "screen",
            width: 1488,
            height: 889,
          },
          {
            src: "/solutions/finance/Payment 02.png",
            alt: "Adding a new payment type in DARVA",
            kind: "screen",
            width: 1488,
            height: 889,
          },
        ],
      },
    ],
  },
  // --- Itens novos (textos de rascunho, revisar) ---
  {
    eyebrow: "Compliance",
    illustration: ilustra("Compliance"),
    title: "Stay compliant without the paperwork",
    description:
      "Track expiry dates, right-to-work and licence checks, with automatic alerts before anything lapses.",
    image: "/web/Compliance.png",
    imageAlt: "DARVA compliance screen",
  },
  {
    eyebrow: "Maintenance",
    illustration: ilustra("Maintenance"),
    title: "Keep your fleet roadworthy",
    description:
      "Plan services, log repairs and follow every job until the vehicle is back on the road.",
    // Cada botão mostra só as próprias imagens (pasta public/solutions/maintenance).
    buttons: [
      {
        label: "Mobile Booking",
        icon: "celular",
        slides: [
          {
            src: "/solutions/maintenance/Booking-Mobile.png",
            alt: "Booking a maintenance or van swap slot in the DARVA app",
            kind: "mobile",
            width: 1516,
            height: 873,
          },
        ],
      },
      {
        label: "Manage Bookings ",
        icon: "calendario",
        slides: [
          {
            src: "/solutions/maintenance/Booking-Manage01.png",
            alt: "Maintenance booking availability on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 833,
          },
          {
            src: "/solutions/maintenance/Booking-Manage02.png",
            alt: "Maintenance booking confirmation on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 833,
          },
          {
            src: "/solutions/maintenance/Booking-Manage03.png",
            alt: "Completed maintenance bookings on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 833,
          },
        ],
      },
    ],
  },
  {
    eyebrow: "Inspections",
    illustration: ilustra("Inspections"),
    title: "Vehicle checks from your mobile App",
    description:
      "Daily inspections and damage reports with photos, sent straight to your team.",
    // Carrossel com as imagens da pasta public/solutions/inspection, na ordem.
    slides: [
      {
        src: "/solutions/inspection/Inspection01.png",
        alt: "Starting a vehicle inspection in the DARVA app",
        kind: "mobile",
        width: 1516,
        height: 873,
      },
      {
        src: "/solutions/inspection/Inspection02.png",
        alt: "Taking photos of the rear of the vehicle in the DARVA app",
        kind: "mobile",
        width: 1516,
        height: 873,
      },
      {
        src: "/solutions/inspection/Inspection003.png",
        alt: "Taking photos of the engine and underneath the vehicle in the DARVA app",
        kind: "mobile",
        width: 1516,
        height: 873,
      },
      {
        src: "/solutions/inspection/Inspection04.png",
        alt: "Reviewing and finishing an inspection in the DARVA app",
        kind: "mobile",
        width: 1516,
        height: 873,
      },
    ],
  },
  {
    eyebrow: "Documents",
    illustration: ilustra("Documents"),
    title: "Every document in one place",
    description:
      "Collect, sign and store contractor documents digitally, organised by type and always up to date.",
    // Carrossel com as imagens da pasta public/solutions/documents, na ordem.
    slides: [
      {
        src: "/solutions/documents/Documents01.png",
        alt: "Document list on the DARVA platform",
        kind: "screen",
        width: 1488,
        height: 860,
      },
      {
        src: "/solutions/documents/Documents02.png",
        alt: "Adding a new document on the DARVA platform",
        kind: "screen",
        width: 1488,
        height: 860,
      },
      {
        src: "/solutions/documents/Documents03.png",
        alt: "Preparing a PDF document for signature on the DARVA platform",
        kind: "screen",
        width: 1488,
        height: 860,
      },
      { src: "/web/Compliance.png", alt: "Expiring documents on the DARVA platform" },
    ],
  },
  {
    eyebrow: "Training",
    illustration: ilustra("Training"),
    title: "Train and assess your team",
    description:
      "Share training content and assessments, and track it's progress live.",
    // Cada botão mostra só as próprias imagens (pasta public/solutions/training).
    buttons: [
      {
        label: "Manage your team",
        icon: "curso",
        slides: [
          { src: "/web/TrainingWeb.png", alt: "Trainings created on the DARVA platform" },
          {
            src: "/solutions/training/Training 02.png",
            alt: "Contractors training history on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 930,
          },
          {
            src: "/solutions/training/Training 03.png",
            alt: "Training results by team member on the DARVA platform",
            kind: "screen",
            width: 1488,
            height: 930,
          },
        ],
      },
      {
        label: "Training mobile",
        icon: "celular",
        slides: [
          {
            src: "/solutions/training/trainingMobile.png",
            alt: "Watching a training and answering its questionnaire in the DARVA app",
            kind: "mobile",
            width: 1843,
            height: 873,
          },
        ],
      },
    ],
  },
  {
    eyebrow: "Operations",
    illustration: ilustra("Operations"),
    title: "Run daily operations smoothly",
    description:
      "Assign tasks, follow progress and keep every depot running on time.",
    slides: [
      { src: "/web/Schedule.png", alt: "DARVA services schedule screen" },
      {
        src: "/web/Schedule-sidemenu.png",
        alt: "DARVA schedule with the driver details panel open",
      },
    ],
  },
  {
    eyebrow: "Communication",
    illustration: ilustra("Communication"),
    title: "Live chat",
    description:
      "Easy access for workforce members to every company department.",
    slides: [
      {
        src: "/solutions/chat/chat.png",
        alt: "Chat between a driver and the team, in the DARVA app and on the platform",
        kind: "mobile",
        width: 1283,
        height: 1023,
      },
    ],
  },
];

export default function SolutionsRoute() {
  return (
    <>
      <Header />
      <main>
        <SolutionsPage
          variant="web"
          title="Manage your entire operation from one platform"
          description="From recruitment to finance, every department connected in a single web and mobile app platform built for logistics."
          features={FEATURES}
          layout="cards"
        />
      </main>
      <Footer />
    </>
  );
}
