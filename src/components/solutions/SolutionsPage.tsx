import type { ReactNode } from "react";
import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import Image from "next/image";
import DemoButton from "@/src/components/solutions/DemoButton";
import SolutionCards from "@/src/components/solutions/SolutionCards";
import FeatureMedia, {
  type FeatureSlide,
} from "@/src/components/solutions/FeatureMedia";

// Modelo compartilhado pelas páginas /web e /mobile.
// Os textos e imagens de cada página ficam em app/web/page.tsx e
// app/mobile/page.tsx — este arquivo só define o layout.

export type SolutionButton = {
  label: string;
  icon?: string;
  slide?: number;
  slides?: FeatureSlide[];
};

export type SolutionFeature = {
  eyebrow: string; // etiqueta pequena acima do título (ex.: "Recruitment")
  title: string;
  description: string;
  bullets?: string[]; // lista opcional de destaques
  // Modal "View More" (página Solutions): grupos com um título e uma lista.
  details?: { title: string; items: string[] }[];
  // Modal "View More": botões do painel azul. "icon" é um nome da lista
  // ICONES_DOS_BOTOES (em SolutionCards.tsx); "slide" (0 = primeira imagem)
  // faz o botão mostrar aquela imagem do slider.
  // "slides" dá ao botão o seu próprio carrossel (uma imagem só = sem carrossel).
  buttons?: SolutionButton[];
  image?: string; // caminho dentro de /public (ex.: "/web/Fleet.png")
  imageAlt?: string;
  // Ilustração do card (página Solutions). Ex.: "/solutions/Fleet-Ilustra.svg".
  illustration?: string;
  // Opcional: várias imagens que se revezam (só na página Solutions).
  // Se não tiver, mostra só a `image`.
  slides?: FeatureSlide[];
  dark?: boolean; // true = fundo escuro (#0B1D1F) e textos claros
  cta?: boolean; // true = botão "Book a Free Demo" no fim do texto
};

type SolutionsPageProps = {
  variant: "web" | "mobile"; // muda o formato da imagem (tela larga x celular)
  // Topo da página: use title + description (topo padrão) ou um "hero" próprio.
  title?: string;
  description?: string;
  hero?: ReactNode;
  features: SolutionFeature[];
  // "cards": grade de cards com ilustração (página Solutions).
  // "rows": texto + imagem alternando os lados (página Mobile).
  layout?: "rows" | "cards";
};

// Dimensões reais das imagens em /public (usadas para evitar "pulos" no layout).
const IMAGE_SIZE = {
  web: { width: 2252, height: 1300 },
  mobile: { width: 609, height: 1237 },
};

export default function SolutionsPage({
  variant,
  title,
  description,
  hero,
  features,
  layout = "rows",
}: SolutionsPageProps) {
  const size = IMAGE_SIZE[variant];

  return (
    <>
      {/* Topo da página */}
      {hero ?? (
      <section
        className={[
          "relative isolate overflow-hidden bg-[#0A2427] text-white",
          layout === "cards"
            ? "pt-[120px] pb-[8px] sm:pt-[180px] sm:pb-[42px]"
            : "pt-36 pb-8 sm:pt-44 sm:pb-28",
        ].join(" ")}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-[#123d42] to-[#0B1D1F]" 
        />
        <Container className="text-center">
          <h1 className="mx-auto font-display text-3xl font-normal leading-[1.1] sm:text-7xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-[660px] text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        </Container>
      </section>
      )}

      {layout === "cards" ? (
        <SolutionCards features={features} />
      ) : (
      /* Lista de funcionalidades: texto + imagem, alternando os lados */
      <section id="features" className="bg-white">
        {features.map((feature, index) => {
          const imageFirst = index % 2 === 1;
          const dark = !!feature.dark;
          // Blocos claros vizinhos dividem o espaço entre eles; o bloco
          // escuro e as pontas da lista recebem o espaço completo.
          const prevDark = index === 0 || !!features[index - 1]?.dark;
          const nextDark =
            index === features.length - 1 || !!features[index + 1]?.dark;
          return (
            <div
              key={feature.title}
              className={
                dark
                  ? "bg-[#0B1D1F] py-20 sm:py-28"
                  : [
                      prevDark ? "pt-20 sm:pt-28" : "pt-10 sm:pt-14",
                      nextDark ? "pb-20 sm:pb-28" : "pb-10 sm:pb-14",
                    ].join(" ")
              }
            >
              <Container>
                <article
                  className={[
                    "grid items-center gap-8",
                    variant === "web"
                      ? // Lado a lado a partir de 1280px, com a imagem fixa em 744px
                        // (744 × 430). Abaixo disso: texto em cima, imagem embaixo.
                        imageFirst
                        ? "xl:grid-cols-[744px_minmax(0,1fr)] xl:gap-10"
                        : "xl:grid-cols-[minmax(0,1fr)_744px] xl:gap-10"
                      : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
                  ].join(" ")}
                >
                  <div
                    className={
                      imageFirst
                        ? variant === "web"
                          ? "xl:order-2"
                          : "md:order-2"
                        : undefined
                    }
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
                      {feature.eyebrow}
                    </p>
                    <h2
                      className={[
                        "mt-2 font-display text-2xl font-normal leading-[1.15] sm:text-2xl",
                        dark ? "text-white" : "text-[#202020]",
                      ].join(" ")}
                    >
                      {feature.title}
                    </h2>
                    <p
                      className={[
                        "mt-2 text-base leading-relaxed sm:text-sm",
                        dark ? "text-white/75" : "text-[#5c5c5c]",
                      ].join(" ")}
                    >
                      {feature.description}
                    </p>
                    {feature.bullets && (
                      <ul
                        className={[
                          "mt-5 space-y-2",
                          dark ? "text-white" : "text-[#202020]",
                        ].join(" ")}
                      >
                        {feature.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                    {feature.cta && <DemoButton className="mt-8" />}
                  </div>

                  {variant === "web" ? (
                    <div
                      className={[
                        feature.slides && feature.slides.length > 1
                          ? "mb-7"
                          : "",
                        "mx-auto w-full max-w-[744px]",
                        imageFirst ? "xl:order-1" : "",
                      ].join(" ")}
                    >
                      <FeatureMedia
                        dark={dark}
                        slides={
                          feature.slides ?? [
                            { src: feature.image ?? "", alt: feature.imageAlt ?? "" },
                          ]
                        }
                      />
                    </div>
                  ) : (
                    <div
                      className={[
                        "flex justify-center rounded-3xl bg-[#f3f5f5] p-4 sm:p-8",
                        imageFirst ? "md:order-1" : "",
                      ].join(" ")}
                    >
                      <Image
                        src={feature.image ?? ""}
                        alt={feature.imageAlt ?? ""}
                        width={size.width}
                        height={size.height}
                        sizes="280px"
                        className="h-auto w-full max-w-[260px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
                      />
                    </div>
                  )}
                </article>
              </Container>
            </div>
          );
        })}
      </section>
      )}

      {/* Chamada final */}
      <section className="bg-[#0A2427] py-20 text-white sm:py-24">
        <Container className="text-center">
          <h2 className="mx-auto max-w-[900px] font-display text-3xl font-normal leading-[1.15] sm:text-5xl">
            Ready to see DARVA in action?
          </h2>
          <p className="mx-auto mt-4 max-w-[660px] text-white/80">
            Book a demonstration and we&apos;ll show you how DARVA fits your
            operation.
          </p>
          <Button
            href="/#contact"
            className="mt-8 !rounded-lg !px-6 !py-2.5 max-sm:!w-full"
          >
            Book a Free Demo
          </Button>
        </Container>
      </section>
    </>
  );
}
