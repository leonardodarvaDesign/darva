"use client";

import {
  Bell,
  FolderOpen,
  House,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Button from "@/src/components/ui/Button";
import BookDemoModal from "@/src/components/sections/BookDemoModal";
import HomeImage from "../../../public/mobile/png/Home.png";
import InvoiceImage from "../../../public/mobile/png/Invoice.png";
import DocumentsImage from "../../../public/mobile/png/Documents.png";
import NotificationsImage from "../../../public/mobile/png/Notifications.png";
import BookingsImage from "../../../public/mobile/png/Bookings.png";
import HireAgreementImage from "../../../public/mobile/png/Hire-Agreement.png";
import InspectionImage from "../../../public/mobile/png/Inspection.png";
import DamageReportsImage from "../../../public/mobile/png/Damage-Reports.png";

type AppFeature = {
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

export default function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [featureCycle, setFeatureCycle] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const activeFeature = appFeatures[activeIndex];
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const nextFeatureTimeoutId = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % appFeatures.length);
      setFeatureCycle((cycle) => cycle + 1);
    }, FEATURE_DURATION_MS);

    return () => window.clearTimeout(nextFeatureTimeoutId);
  }, [activeIndex, featureCycle]);

  function selectFeature(index: number) {
    setActiveIndex(index);
    setFeatureCycle((cycle) => cycle + 1);
  }

  return (
    <section id="about" className="py-20 min-[45rem]:py-[140px]">
      <div className="mx-auto w-full max-w-[1126px] px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,550px)_minmax(0,1fr)] lg:gap-20">
          {/* Phone preview */}
          <div className="order-2 flex flex-col items-center lg:order-1">
            <div className="relative flex w-full justify-center overflow-hidden  px-6 pt-7 pb-10 lg:min-h-[676px]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl"
              />
              <div className="relative z-10 aspect-[301/650] w-full max-w-[301px]">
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

            <div className="mt-4 flex flex-wrap justify-center gap-3">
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
          </div>

          {/* Copy + feature list */}
          <div className="order-1 flex flex-col lg:order-2 lg:min-h-[676px]">
            <header className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
                Darva App
              </p>
              <h2 className="mt-1 max-w-[480px] font-display text-2xl font-normal leading-[1.15] text-foreground sm:text-[32px]">
                Everything your contractors need in one app
              </h2>
              <p className="mt-2 max-w-[480px] text-base leading-6 text-muted">
                Manage with less operational effort. A solution designed for
                companies that want to scale safely.
              </p>
            </header>

            <nav aria-label="Darva app features" className="flex flex-col gap-4">
              {appFeatures.map(({ title, icon }, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectFeature(index)}
                    className={[
                      "flex min-h-[35px] w-full items-center gap-2 rounded-[10px] border-l-[3px] px-[9px] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      isActive
                        ? "min-h-11 border-primary bg-white text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
                        : "border-transparent text-muted hover:bg-white/70 hover:text-foreground",
                    ].join(" ")}
                  >
                    <FeatureIcon
                      icon={icon}
                      size={isActive ? 18 : 16}
                      className={isActive ? "text-foreground" : "text-muted"}
                    />
                    <span
                      className={
                        isActive
                          ? "text-lg font-semibold"
                          : "text-base font-normal"
                      }
                    >
                      {title}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 lg:mt-auto">
              <Button
                type="button"
                onClick={() => setIsDemoModalOpen(true)}
                className="!max-h-none !min-h-10 !rounded-lg !px-4 !py-2"
              >
                Book a Free Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
