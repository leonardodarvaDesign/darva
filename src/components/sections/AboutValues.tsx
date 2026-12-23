import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import {
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

// ============================================================================
//  Página About Us: "Our Values".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Our values";
const TITULO = "The Principles Behind Everything We Do";
const DESCRICAO =
  "Our values are shaped by our experience, our people and our commitment to building technology that makes a meaningful difference.";

const VALORES = [
  {
    icone: Lightbulb,
    titulo: "Purposeful Innovation",
    texto:
      "We innovate to solve real problems, not simply to introduce new technology.",
  },
  {
    icone: Users,
    titulo: "People First",
    texto:
      "We build technology around the needs of the people who use it every day.",
  },
  {
    icone: ShieldCheck,
    titulo: "Integrity & Transparency",
    texto:
      "We believe trust, honesty and transparency are the foundations of lasting business relationships.",
  },
  {
    icone: Layers,
    titulo: "Simplicity",
    texto:
      "We turn complex operational challenges into intuitive and accessible solutions.",
  },
  {
    icone: Handshake,
    titulo: "Shared Success",
    texto:
      "Our success is measured by the success of the businesses and people who use our technology.",
  },
  {
    icone: TrendingUp,
    titulo: "Continuous Improvement",
    texto: "We listen, learn and evolve alongside the industry we serve.",
  },
];

export default function AboutValues() {
  return (
    <section
      aria-labelledby="about-values-title"
      className="bg-white py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal as="header">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
              {ETIQUETA}
            </p>
            <h2
              id="about-values-title"
              className="mt-1 max-w-[920px] text-balance font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
            >
              {TITULO}
            </h2>
            <p className="mt-3 max-w-[720px] text-base leading-relaxed text-[#0B1D1F]/80 sm:text-lg">
              {DESCRICAO}
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:gap-6">
            {VALORES.map(({ icone: Icone, titulo, texto }, index) => (
              <Reveal
                as="li"
                delay={(index % 2) * 0.1}
                key={titulo}
                className="rounded-3xl border border-[#0B1D1F]/15 p-6 lg:p-8"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary">
                  <Icone size={24} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-snug sm:text-2xl">
                  {titulo}
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-[#0B1D1F]/80 lg:text-lg lg:leading-[1.7]">
                  {texto}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
