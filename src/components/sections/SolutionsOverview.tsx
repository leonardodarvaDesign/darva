"use client";

import {
  PoundSterling,
  Truck,
  Users,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "@/src/components/ui/Container";

const description =
  "Manage with less operational effort. A solution designed for companies that want to scale safely.";

type CapabilityMedia =
  | { type: "image"; src: string; alt: string }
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
    title: "Fleet",
    icon: Truck,
    media: {
      type: "image",
      src: "/fleet.svg",
      alt: "Fleet solution preview",
    },
  },
  {
    title: "Finance",
    icon: PoundSterling,
    media: {
      type: "image",
      src: "/Finance.svg",
      alt: "Finance solution preview",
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
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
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
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const activeCapability = capabilities[activeIndex];

  useEffect(() => {
    if (isAutoplayPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % capabilities.length);
    }, 5_000);

    return () => window.clearInterval(intervalId);
  }, [isAutoplayPaused]);

  function selectCapability(index: number) {
    setActiveIndex(index);
    setIsAutoplayPaused(true);
  }

  return (
    <section id="solutions" className="pt-16 pb-20 min-[45rem]:pt-[185px]">
      <Container>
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
          <Image
            src={activeCapability.media.src}
            alt={activeCapability.media.alt}
            width={1142}
            height={666}
            unoptimized
            className="mt-8 h-auto w-full rounded-lg"
          />
        )}
      </Container>
    </section>
  );
}
