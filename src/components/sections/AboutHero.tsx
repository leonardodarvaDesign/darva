import Container from "@/src/components/ui/Container";

// ============================================================================
//  Página About Us: hero. Mesmo visual do topo da página Solutions.
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Our story. Our purpose.";
const TITULO = ["Born from Logistics.", "Built for Logistics."]; // uma linha cada
const SUBTITULO = "We didn’t just study the logistics industry. We lived it.";
const DESCRICAO =
  "Built on over 12 years of hands-on industry experience, DARVA was created to solve real operational challenges, empower people and transform the way logistics businesses operate.";
const DESTAQUE = "Real experience. Real challenges. Real solutions.";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-[#0A2427] pt-[120px] pb-14 text-white sm:pt-[180px] sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-[#123d42] to-[#0B1D1F]"
      />
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
          {ETIQUETA}
        </p>
        <h1
          id="about-title"
          className="mx-auto mt-3 font-display text-3xl font-normal leading-[1.1] sm:text-6xl lg:text-7xl"
        >
          {TITULO.map((linha) => (
            <span key={linha} className="block">
              {linha}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-[660px] text-lg font-semibold leading-snug sm:text-2xl">
          {SUBTITULO}
        </p>
        <p className="mx-auto mt-4 max-w-[660px] text-base leading-relaxed text-white/80 sm:text-lg">
          {DESCRICAO}
        </p>
        <p className="mx-auto mt-6 max-w-[660px] text-balance text-base font-semibold text-primary sm:text-lg">
          {DESTAQUE}
        </p>
      </Container>
    </section>
  );
}
