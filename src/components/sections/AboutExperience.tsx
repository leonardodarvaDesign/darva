import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import { Lightbulb } from "lucide-react";

// ============================================================================
//  Página About Us: "The Experience Behind DARVA".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "The experience behind DARVA";
const TITULO = "From the Depot Floor to Business Leadership";
const DESCRICAO =
  "Every stage of our journey has shaped the way DARVA understands, designs and delivers technology.";

const NUMEROS = [
  { valor: "12+", texto: "Years of Industry Experience" },
  { valor: "6", texto: "Logistics Companies" },
];

// Linha do tempo, de cima para baixo. A última etapa mostra uma lâmpada no
// lugar do número.
const ETAPAS = [
  {
    titulo: "Understanding the Foundations",
    empresa: "TWL — Depot Supervisor & Depot Manager",
    texto:
      "Developing a hands-on understanding of daily logistics operations, workforce coordination, operational performance and depot management.",
  },
  {
    titulo: "Managing the Entire Operation",
    empresa: "Synergy — Depot Manager",
    texto:
      "Managing a diverse fleet and workforce, taking responsibility for recruitment, vehicle maintenance, payments and daily delivery operations across South East London.",
  },
  {
    titulo: "Scaling Operational Management",
    empresa: "Fast UK — Area Manager",
    texto:
      "Overseeing four depots, managing operational performance, recruitment and workforce requirements across multiple locations.",
  },
  {
    titulo: "Understanding the Business as a Whole",
    empresa:
      "SBL Couriers — Area Manager, Operations Manager & Business Manager",
    texto:
      "Developing a comprehensive understanding of business management, departmental integration, financial control, commercial development, organisational structure, legal responsibilities and business expansion.",
  },
  {
    titulo: "Turning Experience into Technology",
    empresa: "DARVA Smart Logistics",
    texto:
      "Bringing years of practical knowledge together to create an integrated technology platform designed around the real needs of the logistics industry.",
  },
];

export default function AboutExperience() {
  return (
    <section
      aria-labelledby="about-experience-title"
      className="bg-primary py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal as="header">
            <p className="text-sm font-semibold uppercase tracking-[0.14em]">
              {ETIQUETA}
            </p>
            <h2
              id="about-experience-title"
              className="mt-1 max-w-[920px] text-balance font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
            >
              {TITULO}
            </h2>
            <p className="mt-3 max-w-[720px] text-base leading-relaxed sm:text-lg">
              {DESCRICAO}
            </p>
          </Reveal>

          <Reveal className="mt-10 rounded-3xl border border-[#0B1D1F]/25 p-5 sm:p-10 lg:mt-12 lg:p-12">
            <dl className="grid grid-cols-2 gap-6 border-b border-[#0B1D1F]/25 pb-8 lg:pb-10">
              {NUMEROS.map((numero) => (
                <div
                  key={numero.texto}
                  className="flex flex-col-reverse justify-end"
                >
                  <dt className="mt-2 text-sm font-semibold leading-snug sm:text-lg">
                    {numero.texto}
                  </dt>
                  <dd className="font-display text-5xl leading-none sm:text-6xl">
                    {numero.valor}
                  </dd>
                </div>
              ))}
            </dl>

            <ol className="pt-8 lg:pt-10">
              {ETAPAS.map((etapa, index) => {
                const ultima = index === ETAPAS.length - 1;
                return (
                  <Reveal
                    as="li"
                    key={etapa.titulo}
                    className="relative flex gap-4 pb-10 last:pb-0 sm:gap-6"
                  >
                    {/* Linha que liga esta etapa à próxima */}
                    {!ultima && (
                      <span
                        aria-hidden="true"
                        className="absolute top-12 bottom-2 left-5 w-px -translate-x-1/2 bg-[#0B1D1F]/35"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-full text-base font-semibold ${
                        ultima ? "bg-white" : "bg-[#0B1D1F] text-white"
                      }`}
                    >
                      {ultima ? (
                        <Lightbulb size={20} strokeWidth={1.8} />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <div className="min-w-0 pt-1.5">
                      <h3 className="text-xl font-semibold leading-snug sm:text-2xl">
                        {etapa.titulo}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#0B1D1F]/75 sm:text-base">
                        {etapa.empresa}
                      </p>
                      <p className="mt-3 max-w-[720px] text-base leading-[1.7] sm:text-lg sm:leading-[1.7]">
                        {etapa.texto}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
