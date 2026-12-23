import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import { Building2, Check, Users } from "lucide-react";

// ============================================================================
//  Página About Us: "Why We Created DARVA".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Why we created DARVA";
const TITULO = ["Two Perspectives.", "One Connected Solution."]; // uma linha cada
const PARAGRAFOS = [
  "Logistics is about more than moving goods. It is about people, processes, responsibilities and relationships.",
  "For a logistics business to succeed, both the operator and the workforce need the right tools to perform at their best.",
];

const CARDS = [
  {
    icone: Building2,
    titulo: "For Logistics Operators",
    descricao:
      "We understand the responsibility of running a logistics business.",
    itens: [
      "Managing multiple departments",
      "Recruiting and retaining workforce",
      "Controlling operational costs",
      "Managing fleet and maintenance",
      "Meeting compliance requirements",
      "Managing payments and finances",
      "Meeting carrier expectations",
      "Growing and scaling operations",
    ],
    destaque: ["More visibility.", "More efficiency.", "More control."],
  },
  {
    icone: Users,
    titulo: "For the Workforce",
    descricao:
      "We understand the everyday challenges of the people who keep logistics moving.",
    itens: [
      "Complex onboarding processes",
      "Unnecessary paperwork",
      "Limited payment transparency",
      "Fragmented communication",
      "Managing work availability",
      "Accessing documents and training",
      "Reporting operational issues",
      "Understanding performance",
    ],
    destaque: ["More transparency.", "More independence.", "More confidence."],
  },
];

const CONCLUSAO =
  "DARVA brings both sides together, creating a connected digital environment where businesses and their workforce can operate more efficiently, communicate more effectively and grow together.";

export default function AboutPerspectives() {
  return (
    <section
      aria-labelledby="about-perspectives-title"
      className="bg-white py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
            <header>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
                {ETIQUETA}
              </p>
              <h2
                id="about-perspectives-title"
                className="mt-1 font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
              >
                {TITULO.map((linha) => (
                  <span key={linha} className="block text-balance">
                    {linha}
                  </span>
                ))}
              </h2>
            </header>
            <div className="max-w-[640px] space-y-5 text-base leading-[1.7] text-[#0B1D1F]/80 sm:text-lg sm:leading-[1.7]">
              {PARAGRAFOS.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </Reveal>

          {/* No desktop as linhas dos dois cards ficam alinhadas entre si. */}
          <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:grid-rows-[repeat(3,auto)] lg:gap-x-6 lg:gap-y-0">
            {CARDS.map(({ icone: Icone, ...card }, index) => (
              <Reveal
                as="article"
                delay={index * 0.12}
                key={card.titulo}
                className="grid rounded-3xl border border-[#0B1D1F]/15 p-6 sm:p-10 lg:row-span-3 lg:grid-rows-subgrid"
              >
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl bg-primary">
                    <Icone size={28} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight sm:text-[28px]">
                    {card.titulo}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#0B1D1F]/75 sm:text-lg">
                    {card.descricao}
                  </p>
                </div>
                <ul className="mt-6 space-y-4">
                  {card.itens.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base leading-6 sm:text-lg"
                    >
                      <Check
                        size={20}
                        strokeWidth={2.2}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-primary-dark"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 flex flex-wrap gap-x-[0.3em] border-t border-[#0B1D1F]/15 pt-6 text-lg font-semibold leading-snug sm:text-xl">
                  {card.destaque.map((frase) => (
                    <span key={frase}>{frase}</span>
                  ))}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal
            as="p"
            className="mx-auto mt-12 max-w-[860px] text-balance text-center text-lg font-semibold leading-relaxed sm:text-xl lg:mt-16"
          >
            {CONCLUSAO}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
