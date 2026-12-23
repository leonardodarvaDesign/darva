"use client";

import {
  CalendarDays,
  GraduationCap,
  PoundSterling,
  ShieldCheck,
  Truck,
  Users,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import Button from "@/src/components/ui/Button";
import Reveal from "@/src/components/ui/Reveal";
import BookDemoModal from "@/src/components/sections/BookDemoModal";

type CapabilityMedia =
  | {
      type: "image";
      src: string;
      alt: string;
      overlay?: { src: string; alt: string };
    }
  | { type: "video"; src: string; poster?: string };

type Capability = {
  title: string;
  icon: LucideIcon;
  media: CapabilityMedia;
};

const capabilities: Capability[] = [
  {
    title: "Recruitment",
    icon: Users,
    media: {
      type: "image",
      src: "/web/Recruitment.png",
      alt: "Recruitment solution preview",
      overlay: {
        src: "/web/Recruitment-Sidemenu.png",
        alt: "Recruitment side menu preview",
      },
    },
  },
  {
    title: "Workforce",
    icon: UserRound,
    media: {
      type: "image",
      src: "/web/workforce.png",
      alt: "Workforce solution preview",
    },
  },
  {
    title: "Profile",
    icon: UserRound,
    media: {
      type: "image",
      src: "/web/workforce-Perfil.png",
      alt: "Team member profile preview",
    },
  },
  {
    title: "Fleet",
    icon: Truck,
    media: {
      type: "image",
      src: "/web/Fleet.png",
      alt: "Fleet solution preview",
    },
  },
  {
    title: "Vehicle Profile",
    icon: Truck,
    media: {
      type: "image",
      src: "/web/Fleet-Vehiclepage.png",
      alt: "Vehicle profile preview",
    },
  },
  {
    title: "Schedule",
    icon: CalendarDays,
    media: {
      type: "image",
      src: "/web/Schedule.png",
      alt: "Schedule solution preview",
      overlay: {
        src: "/web/Schedule-sidemenu.png",
        alt: "Schedule side menu preview",
      },
    },
  },
  {
    title: "Finance",
    icon: PoundSterling,
    media: {
      type: "image",
      src: "/web/Finance.png",
      alt: "Finance solution preview",
      overlay: {
        src: "/web/Finance-Invoices.png",
        alt: "Finance invoices preview",
      },
    },
  },
  {
    title: "Compliance",
    icon: ShieldCheck,
    media: {
      type: "image",
      src: "/web/Compliance.png",
      alt: "Compliance solution preview",
    },
  },
  {
    title: "Training",
    icon: GraduationCap,
    media: {
      type: "image",
      src: "/web/TrainingWeb.png",
      alt: "Training solution preview",
    },
  },
];

export default function SolutionsOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewCycle, setPreviewCycle] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [revealedPreview, setRevealedPreview] = useState<{
    index: number;
    cycle: number;
  } | null>(null);
  const activeCapability = capabilities[activeIndex];
  const reduceMotion = useReducedMotion();
  const tabsRef = useRef<HTMLElement>(null);

  // On small screens the tabs scroll horizontally: keep the active tab in view
  // (scrolls only the tab strip, never the page).
  useEffect(() => {
    const tabs = tabsRef.current;
    const activeTab = tabs?.children[activeIndex] as HTMLElement | undefined;

    if (!tabs || !activeTab || tabs.scrollWidth <= tabs.clientWidth) {
      return;
    }

    tabs.scrollTo({
      left:
        activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, reduceMotion]);

  useEffect(() => {
    const revealTimeoutId = window.setTimeout(() => {
      setRevealedPreview({ index: activeIndex, cycle: previewCycle });
    }, 3_000);
    const nextCapabilityTimeoutId = window.setTimeout(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % capabilities.length,
      );
      setPreviewCycle((cycle) => cycle + 1);
    }, 8_000);

    return () => {
      window.clearTimeout(revealTimeoutId);
      window.clearTimeout(nextCapabilityTimeoutId);
    };
  }, [activeIndex, previewCycle]);

  function selectCapability(index: number) {
    setActiveIndex(index);
    setPreviewCycle((cycle) => cycle + 1);
  }

  return (
    <section
      id="solutions"
      className="py-20 sm:py-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-[max(96px,12svh)] lg:pb-[clamp(40px,6svh,112px)]"
    >
      {/* No celular (<640px) os botões vão para baixo da imagem (order-last). */}
      <div className="mx-auto flex w-full max-w-[1126px] flex-col px-6 sm:block">
        <header className="max-sm:contents sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
              Darva Web
            </p>
            <h2 className="mt-1 font-display text-3xl font-normal leading-[1.08] text-foreground">
              Transform the way you manage logistics
            </h2>
            <p className="mt-1 text-base leading-6 text-muted">
              From recruitment to finance, we have you covered.
            </p>
          </Reveal>
          <Reveal distancia={0} className="flex flex-col gap-2 max-sm:order-last max-sm:mt-6 sm:shrink-0 sm:flex-row sm:items-center">
            <Link
              href="/solutions"
              className="ui-button inline-flex min-w-[132px] items-center justify-center rounded-lg max-sm:w-full bg-gray-100 px-6 py-2.5 text-sm font-semibold text-[#292929] transition-colors hover:bg-gray-200 "
            >
              See More
            </Link>
            <Button
              type="button"
              onClick={() => setIsDemoModalOpen(true)}
              className="!max-h-none !min-h-10 shrink-0 !rounded-lg !px-6 !py-2 max-sm:!w-full"
            >
              Book a Free Demo
            </Button>
          </Reveal>
        </header>

        {/* Tabs: a row on desktop, a horizontal scroll carousel on mobile */}
        <Reveal delay={0.1}>
        <nav
          ref={tabsRef}
          aria-label="Solutions"
          className="relative -mx-6 mt-4 flex snap-x snap-mandatory items-center gap-2 overflow-x-auto px-6 py-2 [scrollbar-width:none] lg:mt-4 xl:mx-0 xl:justify-between xl:overflow-visible xl:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {capabilities.map(({ title, icon: Icon }, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={title}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCapability(index)}
                className={[
                  "flex shrink-0 snap-center items-center gap-1.5 whitespace-nowrap rounded-[10px] border-2 px-2.5 py-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isActive
                    ? "border-primary bg-white text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
                    : "border-transparent text-muted hover:bg-white/70 hover:text-foreground",
                ].join(" ")}
              >
                <Icon
                  size={isActive ? 16 : 15}
                  strokeWidth={1.8}
                  className={isActive ? "text-foreground" : "text-muted"}
                />
                <span
                  className={
                    isActive
                      ? "text-[15px] font-semibold"
                      : "text-sm font-normal"
                  }
                >
                  {title}
                </span>
              </button>
            );
          })}
        </nav>
        </Reveal>

        {/* No computador a imagem diminui em telas baixas para a seção caber na tela. */}
        <Reveal delay={0.15} className="mt-2 w-full lg:mx-auto lg:max-w-[calc((100svh-330px)*805/464)]">
          {activeCapability.media.type === "video" ? (
            <video
              key={activeCapability.title}
              src={activeCapability.media.src}
              poster={activeCapability.media.poster}
              aria-label={`${activeCapability.title} solution preview`}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="w-full "
            />
          ) : (
            <div className="relative aspect-[805/464] min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(32,32,32,0.14)] sm:rounded-3xl">
              <Image
                src={activeCapability.media.src}
                alt={activeCapability.media.alt}
                width={2252}
                height={1300}
                quality={90}
                sizes="(min-width: 1126px) 1078px, calc(100vw - 48px)"
                className="absolute inset-0 h-full w-full object-fill"
              />
              {activeCapability.media.overlay &&
                revealedPreview?.index === activeIndex &&
                revealedPreview.cycle === previewCycle && (
                  <motion.div
                    key={`${activeCapability.title}-${previewCycle}`}
                    aria-hidden="true"
                    initial={{
                      opacity: 0,
                      scale: reduceMotion ? 1 : 0.96,
                    }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.65,
                      delay: reduceMotion ? 0 : 0.15,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeCapability.media.overlay.src}
                      alt={activeCapability.media.overlay.alt}
                      width={2252}
                      height={1300}
                      quality={90}
                      sizes="(min-width: 1126px) 1078px, calc(100vw - 48px)"
                      className="absolute inset-0 h-full w-full object-fill"
                    />
                  </motion.div>
                )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl border border-[#a7a7a7] sm:rounded-3xl"
              />
            </div>
          )}

          {/*
            Previous layout, retained for comparison:
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" role="group" aria-label="Solutions">
              {capabilities.map(({ title, icon: Icon }, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectCapability(index)}
                    className={isActive ? "border-primary opacity-100" : "border-transparent opacity-50"}
                  >
                    <h2>
                      <Icon size={17} strokeWidth={1.8} />
                      {title}
                    </h2>
                    <p>Manage with less operational effort. A solution designed for companies that want to scale safely.</p>
                  </button>
                );
              })}
            </div>
            {activeCapability.media.type === "video" ? (
              <video
                key={activeCapability.title}
                src={activeCapability.media.src}
                poster={activeCapability.media.poster}
                aria-label={`${activeCapability.title} solution preview`}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="mt-8 w-full rounded-lg"
              />
            ) : (
              <Image
                src={activeCapability.media.src}
                alt={activeCapability.media.alt}
                width={1142}
                height={666}
                unoptimized
                className="mt-8 h-auto w-full rounded-lg"
              />
            )}
          */}
        </Reveal>
      </div>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
