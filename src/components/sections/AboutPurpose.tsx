import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";

// ============================================================================
//  Página About Us: "Our Purpose".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Technology with purpose";
const TITULO = ["We Believe Logistics", "Should Be Simpler."]; // uma linha cada
const CRENCAS = [
  "We believe logistics operators should spend less time managing systems and more time managing their businesses.",
  "We believe drivers and contractors deserve transparency, accessibility and the tools to manage their working lives.",
  "We believe powerful technology should be accessible to every logistics business, regardless of its size.",
];
const FECHAMENTO = ["That is what drives us.", "That is why DARVA exists."]; // uma linha cada

export default function AboutPurpose() {
  return (
    <section
      aria-labelledby="about-purpose-title"
      className="bg-primary py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal as="header" className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em]">
              {ETIQUETA}
            </p>
            <h2
              id="about-purpose-title"
              className="mt-2 font-display text-3xl font-normal leading-[1.1] sm:text-5xl lg:text-6xl"
            >
              {TITULO.map((linha) => (
                <span key={linha} className="block">
                  {linha}
                </span>
              ))}
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
            {CRENCAS.map((crenca, index) => (
              <Reveal
                as="li"
                delay={index * 0.12}
                key={crenca}
                className="border-t-2 border-[#0B1D1F] pt-5 text-lg font-semibold leading-relaxed sm:text-xl sm:leading-relaxed"
              >
                {crenca}
              </Reveal>
            ))}
          </ul>

          <Reveal
            as="p"
            className="mt-14 text-center font-display text-2xl leading-[1.25] sm:text-4xl lg:mt-20"
          >
            {FECHAMENTO.map((linha) => (
              <span key={linha} className="block">
                {linha}
              </span>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
