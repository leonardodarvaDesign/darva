import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";

// ============================================================================
//  Página About Us: "Our Commitment".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Our commitment";
const TITULO = ["More Than a Software Provider.", "Your Technology Partner."]; // uma frase por linha
const PARAGRAFOS = [
  "We understand that choosing a technology platform is about more than choosing a set of features. It is about choosing a partner who understands your business, supports your ambitions and evolves alongside you.",
  "At DARVA, we are committed to listening to our customers, understanding their challenges and continuously developing solutions that deliver real value.",
];
const COMPROMISSOS = [
  "As your business grows, we grow with you.",
  "Your challenges become our challenges.",
  "Your success becomes our success.",
];

export default function AboutCommitment() {
  return (
    <section
      aria-labelledby="about-commitment-title"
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
                id="about-commitment-title"
                className="mt-1 font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
              >
                {TITULO.map((linha) => (
                  <span key={linha} className="block text-balance">
                    {linha}
                  </span>
                ))}
              </h2>
            </header>
            <div className="max-w-[640px] space-y-5 text-base leading-[1.75] text-[#0B1D1F]/80 sm:text-lg sm:leading-[1.75]">
              {PARAGRAFOS.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </Reveal>

          <ul className="mt-12 border-b border-[#0B1D1F]/15 lg:mt-16">
            {COMPROMISSOS.map((frase) => (
              <Reveal
                as="li"
                key={frase}
                className="text-balance border-t border-[#0B1D1F]/15 py-6 font-display text-2xl leading-[1.25] sm:py-8 sm:text-4xl"
              >
                {frase}
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
