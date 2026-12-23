import DemoButton from "@/src/components/solutions/DemoButton";
import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import Link from "next/link";

// ============================================================================
//  Página About Us: chamada final.
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Let’s build the future together";
const TITULO = ["Built from Experience.", "Designed for Your Success."]; // uma linha cada
const DESCRICAO =
  "Discover what happens when real logistics experience meets intelligent technology.";
const BOTAO_DEMO = "Book a Demo"; // abre o formulário de demonstração
const BOTAO_SOLUCOES = "Explore Our Solutions"; // leva à página Solutions

export default function AboutCta() {
  return (
    <section
      aria-labelledby="about-cta-title"
      className="bg-primary py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container className="text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.14em]">
            {ETIQUETA}
          </p>
          <h2
            id="about-cta-title"
            className="mt-2 font-display text-3xl font-normal leading-[1.1] sm:text-5xl lg:text-6xl"
          >
            {TITULO.map((linha) => (
              <span key={linha} className="block text-balance">
                {linha}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-balance text-base leading-relaxed sm:text-xl sm:leading-relaxed">
            {DESCRICAO}
          </p>
        </Reveal>
        <Reveal
          distancia={0}
          delay={0.15}
          className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <DemoButton
            label={BOTAO_DEMO}
            variant="dark"
            className="!max-h-none !min-h-12 !text-base sm:!min-w-[220px]"
          />
          <Link
            href="/solutions"
            className="ui-button inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 text-base font-semibold text-[#0B1D1F] transition-all duration-200 hover:scale-[1.05] hover:shadow-md max-sm:w-full sm:min-w-[220px]"
          >
            {BOTAO_SOLUCOES}
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
