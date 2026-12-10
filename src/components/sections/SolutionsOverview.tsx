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
import Container from "@/src/components/ui/Container";

const description =
  "Manage with less operational effort. A solution designed for companies that want to scale safely.";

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
      overlay: {
        src: "/workforce-Perfil.svg",
        alt: "Workforce profile preview",
      },
    },
  },
  {
    title: "Fleet",
    icon: Truck,
    media: {
      type: "image",
      src: "/Fleet.svg",
      alt: "Fleet solution preview",
      overlay: {
        src: "/Fleet-Vehiclepage.svg",
        alt: "Fleet vehicle page preview",
      },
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

function CapabilityCards({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      role="group"
      aria-label="Solutions"
    >
      {capabilities.map(({ title, icon: Icon }, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={title}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(index)}
            className={[
              "block w-full cursor-pointer rounded-xl border-t-4 bg-white px-4 py-4 text-left shadow-md transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              isActive
                ? "border-primary opacity-100"
                : "border-transparent opacity-50",
            ].join(" ")}
          >
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
              <Icon size={17} strokeWidth={1.8} className="text-primary-dark" />
              {title}
            </h2>
            <p className="mt-2 text-sm leading-5 text-muted">{description}</p>
          </button>
        );
      })}
    </div>
  );
}

export default function SolutionsOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewCycle, setPreviewCycle] = useState(0);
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
      <Container>
        <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
              Desktop System
            </p>
            <h2 className="mt-2 mb-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Mange all your operations in one place.
            </h2>
            
        </div>
        <CapabilityCards
          activeIndex={activeIndex}
          onSelect={selectCapability}
        />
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
          <div className="relative mt-8 overflow-hidden rounded-lg">
            <Image
              src={activeCapability.media.src}
              alt={activeCapability.media.alt}
              width={1142}
              height={666}
              unoptimized
              className="block h-auto w-full"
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
                    width={1142}
                    height={666}
                    unoptimized
                    className="h-full w-full"
                  />
                </motion.div>
              )}
          </div>
        )}
      </Container>
    </section>
  );
}
