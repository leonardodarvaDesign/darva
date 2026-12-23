import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";
import Image from "next/image";
import FounderImage from "../../../public/about/founder.jpg";

// ============================================================================
//  Página About Us: "A Message from Our Founder".
//  TEXTOS — edite o que está entre aspas.
//  FOTO: public/about/founder.jpg (quadrada). Para trocar, salve outra com o
//  mesmo nome.
// ============================================================================

const TITULO = "A Message from Our Founder";
const NOME = "Welisson Rodolpho Darlin";
const CARGO = "Founder & CEO";
const EMPRESA = "DARVA Smart Logistics";

// Cada item é um parágrafo. As aspas da citação entram sozinhas no começo e
// no fim. "destaque: true" deixa a frase maior.
const MENSAGEM: { texto: string; destaque?: boolean }[] = [
  {
    texto:
      "Throughout my career in logistics, I had the opportunity to experience the industry from many different perspectives, from managing daily depot operations to overseeing an entire logistics business.",
  },
  {
    texto:
      "I experienced the pressure of meeting operational targets, managing people, maintaining fleets, controlling costs and ensuring that every department worked together.",
  },
  {
    texto:
      "I also saw the challenges faced by drivers and contractors, and how better technology could make a meaningful difference to their everyday working lives.",
  },
  {
    texto: "DARVA was created because I believed there had to be a better way.",
    destaque: true,
  },
  {
    texto:
      "Our ambition is not simply to provide software. It is to give logistics businesses the tools I always wished I had throughout my career, whilst empowering the people who make those businesses possible.",
  },
  {
    texto:
      "Everything we build starts with a simple question: how can we make logistics better for everyone involved?",
  },
];

export default function AboutFounder() {
  return (
    <section
      aria-labelledby="about-founder-title"
      className="bg-primary py-20 text-[#0B1D1F] sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal
            as="h2"
            id="about-founder-title"
            className="text-balance font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
          >
            {TITULO}
          </Reveal>

          <figure className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            {/* No desktop a foto acompanha a leitura (fica parada ao rolar). */}
            <Reveal
              as="figcaption"
              className="flex flex-col gap-5 sm:max-lg:flex-row sm:max-lg:items-center sm:max-lg:gap-8 lg:sticky lg:top-32 lg:self-start"
            >
              <Image
                src={FounderImage}
                alt={`Portrait of ${NOME}`}
                quality={90}
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 240px, 90vw"
                className="aspect-square w-full rounded-3xl object-cover sm:max-lg:w-60"
              />
              <span className="block">
                <span className="block font-display text-2xl leading-tight">
                  {NOME}
                </span>
                <span className="mt-1 block text-base font-semibold leading-relaxed">
                  {CARGO}
                </span>
                <span className="block text-base leading-relaxed">
                  {EMPRESA}
                </span>
              </span>
            </Reveal>

            <Reveal
              as="blockquote"
              delay={0.1}
              className="max-w-[640px] space-y-6"
            >
              {MENSAGEM.map(({ texto, destaque }, index) => (
                <p
                  key={texto}
                  className={
                    destaque
                      ? "text-balance font-display text-2xl leading-[1.3] sm:text-[32px]"
                      : "text-base leading-[1.75] sm:text-lg sm:leading-[1.75]"
                  }
                >
                  {index === 0 && "“"}
                  {texto}
                  {index === MENSAGEM.length - 1 && "”"}
                </p>
              ))}
            </Reveal>
          </figure>
        </div>
      </Container>
    </section>
  );
}
