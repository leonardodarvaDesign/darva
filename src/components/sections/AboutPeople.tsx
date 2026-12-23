import { readdirSync } from "node:fs";
import { join } from "node:path";
import TeamCarousel from "@/src/components/sections/TeamCarousel";
import Container from "@/src/components/ui/Container";
import Reveal from "@/src/components/ui/Reveal";

// ============================================================================
//  Página About Us: "Our People & Technology".
//  TEXTOS — edite o que está entre aspas.
//  FOTOS DO TIME: veja a lista EQUIPE, logo abaixo.
// ============================================================================

const ETIQUETA = "Our people & technology";
const TITULO = "Industry Experience Meets Technology Expertise";
const ABERTURA =
  "Great technology is built by people who understand the problems they are solving.";
const PARAGRAFOS = [
  "At DARVA, we bring together logistics professionals, software engineers, product designers and technology specialists with a shared ambition: to transform the logistics industry through meaningful innovation.",
  "Combining real-world operational knowledge with modern software development, we create solutions that are not only technologically advanced but also practical, intuitive and relevant to everyday business operations.",
  "With a team spanning the United Kingdom and Brazil, we combine international industry experience with technology expertise and a shared commitment to customer success.",
];
const DESTAQUE = ["Different expertise.", "One shared purpose."];

// Pessoas do carrossel, na ordem em que aparecem.
// - "foto": nome do arquivo salvo em public/about/team/, sem a extensão
//   (aceita .jpg, .png ou .webp). Sem o arquivo, aparece o espaço reservado.
// - Para adicionar alguém, copie uma linha; para remover, apague a linha.
const EQUIPE = [
  { foto: "01", nome: "Full Name", cargo: "Job title" },
  { foto: "02", nome: "Full Name", cargo: "Job title" },
  { foto: "03", nome: "Full Name", cargo: "Job title" },
  { foto: "04", nome: "Full Name", cargo: "Job title" },
  { foto: "05", nome: "Full Name", cargo: "Job title" },
  { foto: "06", nome: "Full Name", cargo: "Job title" },
];

const PAISES = [
  {
    bandeira: BandeiraReinoUnido,
    nome: "United Kingdom",
    areas: ["Industry Expertise", "Business & Customer Success"],
  },
  {
    bandeira: BandeiraBrasil,
    nome: "Brazil",
    areas: ["Technology & Innovation", "Product Development"],
  },
];

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

// Bandeiras desenhadas no código: o Windows não mostra os emojis de bandeira.
function BandeiraReinoUnido() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" className="size-full">
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#C8102E" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
    </svg>
  );
}

function BandeiraBrasil() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" className="size-full">
      <path fill="#009739" d="M0 0h60v40H0z" />
      <path fill="#FEDD00" d="m30 5 24 15-24 15L6 20z" />
      <circle cx="30" cy="20" r="8.5" fill="#012169" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        d="M22 17.5Q31 16.500 38 23"
      />
    </svg>
  );
}

// Junta cada pessoa da lista com o arquivo da foto, se ele já existir.
function lerEquipe() {
  let arquivos: string[] = [];
  try {
    arquivos = readdirSync(join(process.cwd(), "public", "about", "team"));
  } catch {
    // a pasta ainda não existe
  }
  return EQUIPE.map(({ foto, nome, cargo }) => {
    const arquivo = arquivos.find(
      (a) =>
        /\.(png|jpe?g|webp|avif)$/i.test(a) &&
        a.replace(/\.[^.]+$/, "").toLowerCase() === foto.toLowerCase(),
    );
    return {
      nome,
      cargo,
      foto: arquivo ? `/about/team/${encodeURIComponent(arquivo)}` : null,
    };
  });
}

export default function AboutPeople() {
  return (
    <section
      aria-labelledby="about-people-title"
      className="overflow-hidden bg-[#0B1D1F] py-20 text-white sm:py-28"
    >
      <Container>
        <Reveal className="mx-auto grid max-w-[1126px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <header>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              {ETIQUETA}
            </p>
            <h2
              id="about-people-title"
              className="mt-1 text-balance font-display text-3xl font-normal leading-[1.15] sm:text-[40px]"
            >
              {TITULO}
            </h2>
            <p className="mt-6 max-w-[560px] text-lg font-semibold leading-relaxed sm:text-xl">
              {ABERTURA}
            </p>
          </header>
          <div className="max-w-[640px] space-y-6 text-base leading-[1.75] text-white/80 sm:text-lg sm:leading-[1.75]">
            {PARAGRAFOS.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </Reveal>
      </Container>

      <Reveal distancia={0} className="my-14 lg:my-20">
        <TeamCarousel equipe={lerEquipe()} />
      </Reveal>

      <Container>
        <div className="mx-auto max-w-[1126px]">
          <Reveal
            as="p"
            className="text-center font-display text-2xl leading-[1.25] text-primary sm:text-4xl"
          >
            {DESTAQUE.map((linha) => (
              <span key={linha} className="block">
                {linha}
              </span>
            ))}
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {PAISES.map(({ bandeira: Bandeira, nome, areas }, index) => (
              <Reveal
                as="li"
                delay={index * 0.12}
                key={nome}
                className="rounded-3xl border border-white/15 bg-white/5 p-6 lg:p-8"
              >
                <span className="block h-8 w-12 overflow-hidden rounded-md">
                  <Bandeira />
                </span>
                <h3 className="mt-5 font-display text-2xl leading-tight">
                  {nome}
                </h3>
                {areas.map((area) => (
                  <p
                    key={area}
                    className="mt-2 text-base leading-relaxed text-white/80 sm:text-lg"
                  >
                    {area}
                  </p>
                ))}
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
