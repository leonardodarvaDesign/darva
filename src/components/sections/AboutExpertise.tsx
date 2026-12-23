import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";

// ============================================================================
//  Página About Us: "Industry Expertise".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Industry expertise";
const TITULO = ["We Understand Logistics.", "Because We’ve Lived It."]; // uma linha cada
const PARAGRAFOS = [
  "Our expertise goes beyond software development. It comes from years of managing real logistics operations, understanding carrier requirements and navigating the complexities of the UK logistics industry.",
  "With first-hand operational experience across delivery networks involving some of the UK’s leading carriers, we understand the challenges, expectations and responsibilities that come with delivering logistics services at scale.",
];

// Transportadoras: só os nomes, em texto. Usar os logotipos depende de
// autorização de cada empresa.
const TRANSPORTADORAS = [
  "Amazon Logistics",
  "Amazon XL",
  "UPS",
  "FedEx",
  "DX Express",
  "ArrowXL",
  "DHL",
];
const E_MAIS = "And more";
// Aviso: deixa claro que não são clientes nem parceiros da DARVA.
const AVISO =
  "These names reflect our team’s operational experience. They do not imply a client relationship, partnership or endorsement.";

const CONCLUSAO =
  "This experience has given us a deep understanding of the unique demands faced by outsourced logistics operators, delivery service providers and their workforce.";
const DESTAQUE = [
  "We understand the pressure.",
  "We understand the complexity.",
  "We understand your business.",
];

const ESTILO_NOME =
  "grid min-h-20 place-items-center rounded-2xl border px-3 py-4 text-center text-base font-semibold sm:min-h-24 sm:text-lg";

export default function AboutExpertise() {
  return (
    <section
      aria-labelledby="about-expertise-title"
      className="bg-[#0B1D1F] py-20 text-white sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
            <header>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                {ETIQUETA}
              </p>
              <h2
                id="about-expertise-title"
                className="mt-1 font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
              >
                {TITULO.map((linha) => (
                  <span key={linha} className="block text-balance">
                    {linha}
                  </span>
                ))}
              </h2>
            </header>
            <div className="max-w-[640px] space-y-5 text-base leading-[1.7] text-white/80 sm:text-lg sm:leading-[1.7]">
              {PARAGRAFOS.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </Reveal>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4">
            {TRANSPORTADORAS.map((nome, index) => (
              <Reveal
                as="li"
                delay={(index % 4) * 0.08}
                key={nome}
                className={`${ESTILO_NOME} border-white/15 bg-white/5`}
              >
                {nome}
              </Reveal>
            ))}
            <Reveal
              as="li"
              delay={0.24}
              className={`${ESTILO_NOME} border-dashed border-primary/60 text-primary`}
            >
              {E_MAIS}
            </Reveal>
          </ul>
          <Reveal as="p" className="mt-4 text-sm leading-relaxed text-white/65">
            {AVISO}
          </Reveal>

          <Reveal className="mt-12 grid gap-6 border-t border-white/15 pt-10 lg:mt-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12 lg:pt-12">
            <p className="font-display text-xl leading-[1.4] text-primary sm:text-[28px]">
              {DESTAQUE.map((frase) => (
                <span key={frase} className="block">
                  {frase}
                </span>
              ))}
            </p>
            <p className="max-w-[640px] text-base leading-[1.7] text-white/80 max-lg:order-first sm:text-lg sm:leading-[1.7]">
              {CONCLUSAO}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
