"use client";

import {
  Bell,
  FolderOpen,
  House,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Button from "@/src/components/ui/Button";
import Reveal from "@/src/components/ui/Reveal";
import BookDemoModal from "@/src/components/sections/BookDemoModal";
import HomeImage from "../../../public/mobile/png/Home.png";
import InvoiceImage from "../../../public/mobile/png/Invoice.png";
import DocumentsImage from "../../../public/mobile/png/Documents.png";
import NotificationsImage from "../../../public/mobile/png/Notifications.png";
import BookingsImage from "../../../public/mobile/png/Bookings.png";
import HireAgreementImage from "../../../public/mobile/png/Hire-Agreement.png";
import InspectionImage from "../../../public/mobile/png/Inspection.png";
import DamageReportsImage from "../../../public/mobile/png/Damage-Reports.png";

export type AppFeature = {
  title: string;
  /** A lucide icon, or the path of a 16x16 icon file in /public/icons. */
  icon: LucideIcon | string;
  image: Parameters<typeof Image>[0]["src"];
};

const appFeatures: AppFeature[] = [
  {
    title: "Home",
    icon: House,
    image: HomeImage,
  },
  {
    title: "Invoice",
    icon: ReceiptText,
    image: InvoiceImage,
  },
  {
    title: "Documents",
    icon: FolderOpen,
    image: DocumentsImage,
  },
  {
    title: "Notifications",
    icon: Bell,
    image: NotificationsImage,
  },
  {
    title: "Bookings",
    icon: "/icons/Bookings.svg",
    image: BookingsImage,
  },
  {
    title: "Hire Agreement",
    icon: "/icons/Hire-Agreement.svg",
    image: HireAgreementImage,
  },
  {
    title: "Inspection",
    icon: "/icons/Inspection.svg",
    image: InspectionImage,
  },
  {
    title: "Damage Reports",
    icon: "/icons/report-search.svg",
    image: DamageReportsImage,
  },
];

// Renders an icon file in the current text color (via CSS mask), so file icons
// follow the same active/inactive colors as the lucide icons.
function FeatureIcon({
  icon: Icon,
  size,
  className,
}: {
  icon: LucideIcon | string;
  size: number;
  className: string;
}) {
  if (typeof Icon !== "string") {
    return <Icon size={size} strokeWidth={1.8} className={className} />;
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        width: size,
        height: size,
        maskImage: `url(${Icon})`,
        WebkitMaskImage: `url(${Icon})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

// Same timing as SolutionsOverview: each screen stays for 8s, then moves on.
const FEATURE_DURATION_MS = 8_000;

type AppShowcaseProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** No desktop, a 1ª metade fica na coluna da esquerda e a 2ª na direita. */
  features?: AppFeature[];
  /** Botão "See More", que leva à página Mobile. */
  showSeeMore?: boolean;
  /** Letra um pouco menor no título e nos cards, para textos longos. */
  compact?: boolean;
  /** "light": fundo branco. Padrão: fundo na cor primária. */
  tone?: "primary" | "light";
  /** Desktop: celular à esquerda e texto à direita. */
  phoneFirst?: boolean;
};

// Sem props = seção App da home. A página Mobile usa a mesma seção com outros
// textos e telas (ver ForContractors.tsx).
export default function AppShowcase({
  id = "about",
  eyebrow = "Darva App",
  title = "Everything your contractors need in one app",
  description = "Manage with less operational effort. A solution designed for companies that want to scale safely.",
  features = appFeatures,
  showSeeMore = true,
  compact = false,
  tone = "primary",
  phoneFirst = false,
}: AppShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [featureCycle, setFeatureCycle] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const activeFeature = features[activeIndex];
  const light = tone === "light";
  const reduceMotion = useReducedMotion();
  const cardsRef = useRef<HTMLElement>(null);

  // No celular/tablet os cards viram um carrossel horizontal: mantém o card
  // ativo centralizado (rola só a faixa de cards, nunca a página).
  useEffect(() => {
    const cards = cardsRef.current;
    const activeCard = cards?.children[activeIndex] as HTMLElement | undefined;
    if (!cards || !activeCard || cards.scrollWidth <= cards.clientWidth) return;
    cards.scrollTo({
      left:
        activeCard.offsetLeft -
        (cards.clientWidth - activeCard.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, reduceMotion]);

  useEffect(() => {
    const nextFeatureTimeoutId = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % features.length);
      setFeatureCycle((cycle) => cycle + 1);
    }, FEATURE_DURATION_MS);

    return () => window.clearTimeout(nextFeatureTimeoutId);
  }, [activeIndex, featureCycle, features.length]);

  function selectFeature(index: number) {
    setActiveIndex(index);
    setFeatureCycle((cycle) => cycle + 1);
  }

  return (
    <section
      id={id}
      className={`overflow-hidden ${light ? "bg-white" : "bg-primary"} py-20 min-[45rem]:py-[140px] lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-[max(96px,12svh)] lg:pb-[clamp(40px,6svh,140px)]`}
    >
      <div className="mx-auto w-full max-w-[1126px] px-6">
        {/*
          Desktop (≥1024px): texto + cards + botões à esquerda, celular à direita.
          Celular/tablet: texto → carrossel de cards → celular → botões.
        */}
        <div
          className={`grid gap-10 ${phoneFirst ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)]" : "lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)]"} lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-[clamp(20px,4svh,48px)]`}
        >
          {/* Texto + cards */}
          <div
            className={`min-w-0 ${phoneFirst ? "lg:col-start-2" : "lg:col-start-1"} lg:row-start-1 lg:self-end`}
          >
            <Reveal as="header">
              <p
                className={`text-sm font-semibold uppercase tracking-[0.14em] ${light ? "text-primary-dark" : "text-[#0B1D1F]"}`}
              >
                {eyebrow}
              </p>
              <h2
                className={`mt-1 max-w-[620px] font-display text-3xl font-normal leading-[1.15] text-[#0B1D1F] ${compact ? "sm:text-[38px]" : "sm:text-[40px]"}`}
              >
                {title}
              </h2>
              <p className="mt-3 max-w-[560px] text-base leading-relaxed text-[#0B1D1F]/80 sm:text-lg">
                {description}
              </p>
            </Reveal>

            {/*
              Cards: carrossel horizontal no celular/tablet;
              grade de 2 colunas no desktop (metade dos cards em cada uma).
            */}
            <Reveal delay={0.1}>
              <nav
                ref={cardsRef}
                aria-label={`${eyebrow} features`}
                style={
                  {
                    "--linhas": Math.ceil(features.length / 2),
                  } as CSSProperties
                }
                className="-mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 py-3 [scrollbar-width:none] lg:mx-0 lg:mt-[clamp(16px,3svh,32px)] lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[repeat(var(--linhas),minmax(0,1fr))] lg:gap-x-5 lg:gap-y-4 lg:overflow-visible lg:px-0 lg:py-0 [&::-webkit-scrollbar]:hidden"
              >
                {features.map(({ title, icon }, index) => {
                  const isActive = index === activeIndex;
                  // Número ímpar: o último card ocupa a linha de baixo inteira.
                  const fillsLastRow =
                    features.length % 2 === 1 && index === features.length - 1;

                  return (
                    <button
                      key={title}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectFeature(index)}
                      className={[
                        "flex min-h-[52px] shrink-0 cursor-pointer snap-center items-center gap-2.5 whitespace-nowrap rounded-xl px-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D1F] lg:min-h-[clamp(44px,7svh,60px)] lg:w-full lg:px-5",
                        isActive
                          ? `${light ? "bg-primary" : "bg-white"} text-[#0B1D1F] shadow-[0_6px_16px_rgba(11,29,31,0.18)]`
                          : `${light ? "bg-[#EEF3F3] hover:bg-[#E0E9E9]" : "bg-white/45 hover:bg-white/70"} text-[#0B1D1F]/65 hover:text-[#0B1D1F]`,
                        fillsLastRow
                          ? "lg:col-span-full lg:row-start-(--linhas)"
                          : "",
                      ].join(" ")}
                    >
                      <FeatureIcon
                        icon={icon}
                        size={isActive ? 20 : 18}
                        className={
                          isActive ? "text-[#0B1D1F]" : "text-[#0B1D1F]/65"
                        }
                      />
                      <span
                        className={
                          isActive
                            ? `text-lg font-semibold ${compact ? "lg:text-[17px]" : "lg:text-xl"}`
                            : `text-base font-normal ${compact ? "" : "lg:text-lg"}`
                        }
                      >
                        {title}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </Reveal>
          </div>

          {/* Celular + lojas */}
          <Reveal
            delay={0.15}
            className={`flex flex-col items-center ${phoneFirst ? "lg:col-start-1" : "lg:col-start-2"} lg:row-span-2 lg:row-start-1 lg:justify-center`}
          >
            <div className="relative flex w-full justify-center px-6 pt-2 pb-6">
              <div
                aria-hidden="true"
                className={`absolute left-1/2 top-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${light ? "bg-primary/30" : "bg-white/40"}`}
              />
              <div className="relative z-10 aspect-[301/650] w-full max-w-[260px] sm:max-w-[301px] lg:max-w-[min(301px,calc((100svh-280px)*301/650))]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={`${activeFeature.title}-${featureCycle}`}
                    initial={{
                      opacity: 0,
                      y: reduceMotion ? 0 : 16,
                      scale: reduceMotion ? 1 : 0.98,
                    }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeFeature.image}
                      alt={`Darva app ${activeFeature.title} screen`}
                      quality={90}
                      sizes="301px"
                      className="h-full w-full object-contain drop-shadow-[0_24px_32px_rgba(16,42,43,0.2)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#contact"
                aria-label="Download on the App Store"
                className="ui-button inline-flex transition-transform duration-200 hover:scale-[1.03]"
              >
                <Image
                  src="/apple%20btn.svg"
                  alt="Download on the App Store"
                  width={120}
                  height={40}
                  unoptimized
                  className="h-10 w-auto"
                />
              </a>
              <a
                href="#contact"
                aria-label="Get it on Google Play"
                className="ui-button inline-flex transition-transform duration-200 hover:scale-[1.03]"
              >
                <Image
                  src="/google%20btn.svg"
                  alt="Get it on Google Play"
                  width={136}
                  height={40}
                  unoptimized
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </Reveal>

          {/* Botões */}
          <Reveal
            distancia={0}
            className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${phoneFirst ? "lg:col-start-2" : "lg:col-start-1"} lg:row-start-2 lg:self-start lg:gap-5`}
          >
            <Button
              type="button"
              variant="dark"
              onClick={() => setIsDemoModalOpen(true)}
              className="!max-h-none !min-h-12 !rounded-xl !px-6 !text-base"
            >
              Book a Free Demo
            </Button>
            {showSeeMore && (
              <a
                href="/mobile"
                className="ui-button inline-flex min-h-12 items-center justify-center rounded-xl bg-[#e9eded] px-6 text-base font-semibold text-[#0B1D1F]/70 transition-colors hover:bg-white hover:text-[#0B1D1F]"
              >
                See More
              </a>
            )}
          </Reveal>
        </div>
      </div>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
