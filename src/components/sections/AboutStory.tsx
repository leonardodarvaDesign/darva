import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";

// ============================================================================
//  Página About Us: "A Solution Born from Real Experience".
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const TITULO = "A Solution Born from Real Experience";

// Primeiro parágrafo: aparece maior, como abertura do texto.
const ABERTURA =
  "DARVA was not created in a boardroom or built around assumptions about how logistics businesses operate. It was born from years of hands-on experience within the industry itself.";

// Cada item é um parágrafo. Para adicionar outro, copie uma linha.
const PARAGRAFOS = [
  "Our story began with our founder’s journey through the UK logistics industry, working across six different logistics companies and progressing from frontline operational management to senior business leadership.",
  "Over more than 12 years, this journey provided first-hand experience across virtually every aspect of running a logistics business — from recruitment, workforce management and daily operations to fleet management, maintenance, payroll, finance, compliance, commercial development and business expansion.",
  "Along the way, one challenge remained consistent: logistics businesses were relying on multiple disconnected systems, manual processes and endless spreadsheets to manage increasingly complex operations.",
];

export default function AboutStory() {
  return (
    <section
      aria-labelledby="about-story-title"
      className="bg-white py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto grid max-w-[1126px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* No desktop o título acompanha a leitura (fica parado ao rolar). */}
          <Reveal
            as="h2"
            id="about-story-title"
            className="max-w-[560px] text-balance font-display text-3xl font-normal leading-[1.15] sm:text-[40px] lg:sticky lg:top-32 lg:self-start"
          >
            {TITULO}
          </Reveal>
          <Reveal delay={0.1} className="max-w-[640px]">
            <p className="text-xl font-semibold leading-relaxed sm:text-2xl sm:leading-relaxed">
              {ABERTURA}
            </p>
            <div className="mt-8 space-y-6 text-base leading-[1.75] text-[#0B1D1F]/80 sm:text-lg sm:leading-[1.75]">
              {PARAGRAFOS.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
