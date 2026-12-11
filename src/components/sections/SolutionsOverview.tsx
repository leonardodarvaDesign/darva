"use client";

import {
  CalendarDays,
  PoundSterling,
  Truck,
  Users,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Button from "@/src/components/ui/Button";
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
      src: "/Recruitment.svg",
      alt: "Recruitment solution preview",
      overlay: {
        src: "/Recruitment-Sidemenu.svg",
        alt: "Recruitment side menu preview",
      },
    },
  },
  {
    title: "Workforce",
    icon: UserRound,
    media: {
      type: "image",
      src: "/workforce.svg",
      alt: "Workforce solution preview",
    },
  },
  {
    title: "Team Member Profile",
    icon: UserRound,
    media: {
      type: "image",
      src: "/workforce-Perfil.svg",
      alt: "Team member profile preview",
    },
  },
  {
    title: "Fleet",
    icon: Truck,
    media: {
      type: "image",
      src: "/Fleet.svg",
      alt: "Fleet solution preview",
    },
  },
  {
    title: "Vehicle Profile",
    icon: Truck,
    media: {
      type: "image",
      src: "/Fleet-Vehiclepage.svg",
      alt: "Vehicle profile preview",
    },
  },
  {
    title: "Finance",
    icon: PoundSterling,
    media: {
      type: "image",
      src: "/Finance.svg",
      alt: "Finance solution preview",
      overlay: {
        src: "/Finance-Invoices.svg",
        alt: "Finance invoices preview",
      },
    },
  },
  {
    title: "Schedule",
    icon: CalendarDays,
    media: {
      type: "image",
      src: "/Schedule.svg",
      alt: "Schedule solution preview",
      overlay: {
        src: "/Schedule-sidemenu.svg",
        alt: "Schedule side menu preview",
      },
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

  useEffect(() => {
    const revealTimeoutId = window.setTimeout(() => {
      setRevealedPreview({ index: activeIndex, cycle: previewCycle });
    }, 3_000);
    const nextCapabilityTimeoutId = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % capabilities.length);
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
    <section id="solutions" className="pt-16 pb-20 min-[45rem]:pt-[185px]">
      <div className="mx-auto w-full max-w-[1126px] px-6">
        <header className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
            Darva Web
          </p>
          <h2 className="mt-1 text-2xl font-bold leading-[1.08] text-foreground">
            Manage your business in one place with our solutions.
          </h2>
          <p className="mt-1 text-base leading-6 text-muted">
            From recruitment to finance, we have you covered.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-[42px]">
          <aside className="flex flex-col lg:min-h-[464px]">
            <nav aria-label="Solutions" className="flex flex-col gap-4">
              {capabilities.map(({ title, icon: Icon }, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectCapability(index)}
                    className={[
                      "flex min-h-[35px] w-full items-center gap-2 rounded-[10px] border-l-[3px] px-[9px] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      isActive
                        ? "min-h-11 border-primary bg-white text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
                        : "border-transparent text-muted hover:bg-white/70 hover:text-foreground",
                    ].join(" ")}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.8}
                      className={isActive ? "text-foreground" : "text-muted"}
                    />
                    <span className="text-base font-semibold">{title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 lg:mt-auto">
              <p className="text-base leading-6 text-foreground">
                And much more, see all your solutions. Request a demo for free.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <Button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="!max-h-none !min-h-10 !rounded-lg !px-4 !py-2"
                >
                  Book a Free Demo
                </Button>
                
              </div>
            </div>
          </aside>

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
            <div className="relative aspect-[805/464] min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.16)]">
              <Image
                src={activeCapability.media.src}
                alt={activeCapability.media.alt}
                width={805}
                height={464}
                unoptimized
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
                      width={805}
                      height={464}
                      unoptimized
                      className="absolute inset-0 h-full w-full object-fill"
                    />
                  </motion.div>
                )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl border-4 border-primary"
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
        </div>
      </div>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
