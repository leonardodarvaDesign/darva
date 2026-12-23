import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import { Target, Telescope } from "lucide-react";

// ============================================================================
//  Página About Us: "Our Mission & Vision".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const CARDS = [
  {
    icone: Target,
    titulo: "Our Mission",
    texto:
      "To empower logistics businesses and their workforce through intelligent, accessible and integrated technology, simplifying operations, reducing complexity and enabling sustainable growth.",
  },
  {
    icone: Telescope,
    titulo: "Our Vision",
    texto:
      "To become a global reference in logistics management technology, transforming the way businesses operate and setting a new standard for efficiency, transparency and connectivity across the logistics industry.",
  },
];

export default function AboutMission() {
  return (
    <section
      aria-label="Our Mission & Vision"
      className="bg-[#0B1D1F] py-20 text-white sm:py-28"
    >
      <Container>
        <div className="mx-auto grid max-w-[1126px] gap-5 lg:grid-cols-2 lg:gap-6">
          {CARDS.map(({ icone: Icone, titulo, texto }, index) => (
            <Reveal
              as="article"
              delay={index * 0.12}
              key={titulo}
              className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-10"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-primary text-[#0B1D1F]">
                <Icone size={28} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-normal leading-[1.15] sm:text-[40px]">
                {titulo}
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-white/80 sm:text-lg sm:leading-[1.7]">
                {texto}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
