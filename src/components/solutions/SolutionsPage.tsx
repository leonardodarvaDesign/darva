import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import Image from "next/image";

// Modelo compartilhado pelas páginas /web e /mobile.
// Os textos e imagens de cada página ficam em app/web/page.tsx e
// app/mobile/page.tsx — este arquivo só define o layout.

export type SolutionFeature = {
  eyebrow: string; // etiqueta pequena acima do título (ex.: "Recruitment")
  title: string;
  description: string;
  bullets?: string[]; // lista opcional de destaques
  image: string; // caminho dentro de /public (ex.: "/web/Fleet.png")
  imageAlt: string;
};

type SolutionsPageProps = {
  variant: "web" | "mobile"; // muda o formato da imagem (tela larga x celular)
  eyebrow: string;
  title: string;
  description: string;
  features: SolutionFeature[];
};

// Dimensões reais das imagens em /public (usadas para evitar "pulos" no layout).
const IMAGE_SIZE = {
  web: { width: 2252, height: 1300 },
  mobile: { width: 609, height: 1237 },
};

export default function SolutionsPage({
  variant,
  eyebrow,
  title,
  description,
  features,
}: SolutionsPageProps) {
  const size = IMAGE_SIZE[variant];

  return (
    <>
      {/* Topo da página */}
      <section className="relative isolate overflow-hidden bg-[#0A2427] pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-black via-[#0A2427] to-[#123d42]"
        />
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary sm:text-base">
            {eyebrow}
          </p>
          <h1 className="mt-2 max-w-[820px] font-display text-4xl font-normal leading-[1.1] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-[640px] text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/#contact" className="!rounded-lg !px-6 !py-2.5">
              Book a Free Demo
            </Button>
            <a
              href="#features"
              className="ui-button inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Explore features
            </a>
          </div>
        </Container>
      </section>

      {/* Lista de funcionalidades: texto + imagem, alternando os lados */}
      <section id="features" className="bg-white py-20 sm:py-28">
        <Container>
          <div className="space-y-20 sm:space-y-28">
            {features.map((feature, index) => {
              const imageFirst = index % 2 === 1;
              return (
                <article
                  key={feature.title}
                  className={[
                    "grid items-center gap-8 lg:gap-14",
                    variant === "web"
                      ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                      : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
                  ].join(" ")}
                >
                  <div
                    className={
                      imageFirst
                        ? variant === "web"
                          ? "lg:order-2"
                          : "md:order-2"
                        : undefined
                    }
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
                      {feature.eyebrow}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-normal leading-[1.15] text-[#202020] sm:text-4xl">
                      {feature.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#5c5c5c] sm:text-lg">
                      {feature.description}
                    </p>
                    {feature.bullets && (
                      <ul className="mt-5 space-y-2 text-[#202020]">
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
                  </div>

                  <div
                    className={[
                      "flex justify-center rounded-3xl bg-[#f3f5f5] p-4 sm:p-8",
                      imageFirst
                        ? variant === "web"
                          ? "lg:order-1"
                          : "md:order-1"
                        : "",
                    ].join(" ")}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt}
                      width={size.width}
                      height={size.height}
                      sizes={
                        variant === "web"
                          ? "(min-width: 1024px) 640px, 100vw"
                          : "280px"
                      }
                      className={
                        variant === "web"
                          ? "h-auto w-full rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
                          : "h-auto w-full max-w-[260px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
                      }
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Chamada final */}
      <section className="bg-[#0A2427] py-20 text-white sm:py-24">
        <Container className="text-center">
          <h2 className="mx-auto max-w-[700px] font-display text-3xl font-normal leading-[1.15] sm:text-5xl">
            Ready to see DARVA in action?
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-white/80">
            Book a demonstration and we&apos;ll show you how DARVA fits your
            operation.
          </p>
          <Button href="/#contact" className="mt-8 !rounded-lg !px-6 !py-2.5 max-sm:!w-full">
            Book a Free Demo
          </Button>
        </Container>
      </section>
    </>
  );
}
