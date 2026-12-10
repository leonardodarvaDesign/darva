"use client";

import Image from "next/image";
import {
  CalendarDays,
  CarFront,
  Check,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  Play,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import Container from "@/src/components/ui/Container";

const appFeatures = [
  {
    title: "Onboarding",
    description:
      "Get started quickly with our easy-to-use onboarding process.",
    icon: CreditCard,
  },
  { title: "Score Card", icon: Star },
  { title: "Daily Tasks", icon: ClipboardCheck },
  { title: "Schedule", icon: CalendarDays },
  { title: "Vehicle Inspection", icon: CarFront },
  { title: "Condition Report", icon: FileCheck2 },
];

export default function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);

  useEffect(() => {
    if (isAutoplayPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % appFeatures.length);
    }, 5_000);

    return () => window.clearInterval(intervalId);
  }, [isAutoplayPaused]);

  function selectFeature(index: number) {
    setActiveIndex(index);
    setIsAutoplayPaused(true);
  }

  return (
    <section id="about" className="py-20 min-[45rem]:py-[140px]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
              Darva App
            </p>
            <h2 className="mt-2 max-w-md text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Everything your contractors need in one app.
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              Simple tools to help contractors stay organised, informed and in control
              of their workday.
            </p>

            <div className="mt-4 space-y-2">
              {appFeatures.map(({ title, description, icon: Icon }, index) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={index === activeIndex}
                  onClick={() => selectFeature(index)}
                  className={`rounded-xl border p-4 ${
                    index === activeIndex
                      ? "border-primary bg-primary/10"
                      : "border-transparent bg-white"
                  } block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                >
                  <h3 className="flex items-center gap-3 text-sm font-semibold text-foreground">
                    <span className="grid size-8 place-items-center rounded-lg bg-white text-primary-dark">
                      <Icon size={17} strokeWidth={1.8} />
                    </span>
                    {title}
                  </h3>
                  {description && (
                    <p className="ml-11 mt-2 text-xs leading-5 text-muted">
                      {description}
                    </p>
                  )}
                </button>
              ))}
            </div>

           
          </div>

          <div className="relative flex flex-col min-h-[620px] items-center justify-center overflow-hidden rounded-[30px] bg-gradient-to-b from-[#5ecbd3] via-[#d1f0f1] to-[#f7fbfb] px-5 pt-12">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl"
            />
            <Image
              src="/HomeMobile.svg"
              alt="Tela do aplicativo Darva para motoristas"
              width={272}
              height={514}
              className="relative z-10 h-[514px] w-[272px] object-contain drop-shadow-[0_24px_32px_rgba(16,42,43,0.2)]"
            />
             <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex min-w-40 items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-left text-white"
              >
                <span className="text-xl font-semibold leading-none">A</span>
                <span>
                  <span className="block text-[9px] leading-3">Download on the</span>
                  <span className="text-sm font-semibold leading-4">App Store</span>
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-w-40 items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-left text-white"
              >
                <Play size={19} fill="white" />
                <span>
                  <span className="block text-[9px] leading-3">GET IT ON</span>
                  <span className="text-sm font-semibold leading-4">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
