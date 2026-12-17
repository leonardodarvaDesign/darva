"use client";

import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import DemoButton from "@/src/components/solutions/DemoButton";
import FeatureMedia from "@/src/components/solutions/FeatureMedia";
import type { SolutionFeature } from "@/src/components/solutions/SolutionsPage";
import { ImageIcon, X } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ============================================================================
//  AJUSTES
// ============================================================================

const BOTAO_CARD = "View More";
const COR_FUNDO = "#0B1D1F"; // fundo da área dos cards
const INTERVALO_ENTRE_CARDS = 0.08; // segundos entre um card e o próximo

// Cor de cada card, na ordem em que aparecem (1º, 2º, 3º...).
// Use "escuro", "branco" ou "azul". Se houver mais cards que cores,
// a lista recomeça do início.
const CORES_DOS_CARDS: Cor[] = [
  "escuro", "branco", "azul",
  "branco", "azul", "escuro",
  "azul", "escuro", "branco",
  "escuro", "branco", "azul",
];

// ============================================================================

type Cor = "escuro" | "branco" | "azul";

const TEMAS: Record<
  Cor,
  { card: string; eyebrow: string; text: string; button: "primary" | "dark"; glow?: boolean }
> = {
  escuro: {
    card: "border border-white/60 bg-[#0B1D1F] text-white",
    eyebrow: "text-primary",
    text: "text-white/75",
    button: "primary",
    glow: true,
  },
  branco: {
    card: "bg-white text-[#0B1D1F]",
    eyebrow: "text-primary",
    text: "text-[#0B1D1F]/70",
    button: "primary",
  },
  azul: {
    card: "bg-primary text-[#0B1D1F]",
    eyebrow: "text-[#0B1D1F]",
    text: "text-[#0B1D1F]/80",
    button: "dark",
  },
};

// Nome usado no endereço de cada solução: "Recruitment" -> "recruitment".
// O footer usa os mesmos nomes: /solutions#recruitment, /solutions#workforce...
export function slugSolucao(nome: string) {
  return nome.trim().toLowerCase().replace(/\s+/g, "-");
}

export default function SolutionCards({
  features,
}: {
  features: SolutionFeature[];
}) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Links do tipo /solutions#recruitment (ex.: no footer) abrem o modal do item.
  // O nome depois do # é a etiqueta do card em minúsculas, sem espaços.
  useEffect(() => {
    const abrirPeloEndereco = () => {
      const alvo = decodeURIComponent(window.location.hash.slice(1));
      if (!alvo) return;
      const index = features.findIndex(
        (feature) => slugSolucao(feature.eyebrow) === slugSolucao(alvo),
      );
      if (index === -1) return;
      document.getElementById("features")?.scrollIntoView({ block: "start" });
      setOpenIndex(index);
    };
    // Espera a página montar antes de abrir (vindo de outra página).
    const espera = window.setTimeout(abrirPeloEndereco, 0);
    window.addEventListener("hashchange", abrirPeloEndereco);
    return () => {
      window.clearTimeout(espera);
      window.removeEventListener("hashchange", abrirPeloEndereco);
    };
  }, [features]);

  const fecharModal = () => {
    setOpenIndex(null);
    // Limpa o #item do endereço, para o mesmo link funcionar de novo.
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  return (
    <section
      id="features"
      className="py-20 sm:py-28"
      style={{ backgroundColor: COR_FUNDO }}
    >
      <Container>
        <ul
          ref={ref}
          className="mx-auto grid max-w-[1126px] gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const tema = TEMAS[CORES_DOS_CARDS[index % CORES_DOS_CARDS.length]];
            return (
              <motion.li
                key={feature.eyebrow}
                initial={{ opacity: 0, y: 24 }}
                animate={
                  inView || reduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 24 }
                }
                // Hover: o card sobe um pouco e ganha uma sombra suave.
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : (index % 6) * INTERVALO_ENTRE_CARDS,
                  ease: "easeOut",
                  y: { duration: 0.3, ease: "easeOut" },
                }}
                className={`flex flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(85,197,208,0.28)] ${tema.card}`}
              >
                {/* Ilustração */}
                <div className="relative mx-auto aspect-[310/280] w-full max-w-[310px]">
                  {feature.illustration ? (
                    <Image
                      src={feature.illustration}
                      alt=""
                      fill
                      sizes="310px"
                      className="object-contain"
                    />
                  ) : (
                    // Espaço reservado até a ilustração ser adicionada.
                    <div
                      aria-hidden="true"
                      className="grid size-full place-items-center rounded-xl border border-dashed border-current/25 opacity-40"
                    >
                      <ImageIcon size={40} strokeWidth={1.25} />
                    </div>
                  )}
                </div>

                <p
                  className={`mt-6 text-sm font-semibold uppercase tracking-[0.06em] ${tema.eyebrow}`}
                >
                  {feature.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-normal leading-[1.1] sm:text-[28px]">
                  {feature.title}
                </h2>
                <p className={`mt-2 mb-6 text-sm leading-relaxed ${tema.text}`}>
                  {feature.description}
                </p>

                <Button
                  type="button"
                  variant={tema.button}
                  onClick={() => setOpenIndex(index)}
                  className={[
                    "mt-auto !max-h-none !min-h-11 w-full !rounded-lg !text-sm",
                    tema.glow ? "shadow-[0_0_18px_rgba(85,197,208,0.55)]" : "",
                  ].join(" ")}
                >
                  {BOTAO_CARD}
                  <span className="sr-only">: {feature.eyebrow}</span>
                </Button>
              </motion.li>
            );
          })}
        </ul>
      </Container>

      <FeatureDialog
        feature={openIndex === null ? null : features[openIndex]}
        onClose={fecharModal}
      />
    </section>
  );
}

// --- Modal com os detalhes do item (abre ao clicar em "View More") -----------

function FeatureDialog({
  feature,
  onClose,
}: {
  feature: SolutionFeature | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (feature && !dialog.open) dialog.showModal();
    if (!feature && dialog.open) dialog.close();
    // Trava a rolagem da página enquanto o modal está aberto.
    document.body.style.overflow = feature ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [feature]);

  const slides =
    feature?.slides ??
    (feature?.image
      ? [{ src: feature.image, alt: feature.imageAlt ?? feature.title }]
      : null);

  // Grupos de detalhes; sem eles, usa a lista simples de bullets.
  const details =
    feature?.details ??
    (feature?.bullets ? [{ title: "", items: feature.bullets }] : []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="feature-dialog-title"
      className="m-auto w-[calc(100%-24px)] max-w-[1126px] rounded-3xl bg-white p-0 text-[#202020] backdrop:bg-black/80"
    >
      {feature && (
        <div className="relative max-h-[92vh] overflow-y-auto p-6 sm:p-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full text-[#202020] hover:bg-black/5 sm:right-6 sm:top-6"
          >
            <X size={28} strokeWidth={1.75} />
          </button>

          {/* Cabeçalho */}
          <p className="text-sm font-semibold uppercase tracking-[0.06em] text-primary sm:text-base">
            {feature.eyebrow}
          </p>
          <h2
            id="feature-dialog-title"
            className="mt-1 pr-10 font-display text-2xl font-normal leading-[1.1] sm:text-3xl"
          >
            {feature.title}
          </h2>
          <p className="mt-2 leading-relaxed text-[#5c5c5c] sm:text-lg">
            {feature.description}
          </p>

          {/* Corpo: detalhes à esquerda, carrossel à direita */}
          <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
            {slides && (
              <div className={`lg:order-2 ${slides.length > 1 ? "mb-7" : ""}`}>
                <FeatureMedia slides={slides} />
              </div>
            )}

            <div className="flex flex-col lg:order-1">
              {details.map((group, i) => (
                <div key={group.title || i} className={i > 0 ? "mt-6" : ""}>
                  {group.title && (
                    <h3 className="text-lg font-semibold leading-snug text-[#202020]">
                      {group.title}
                    </h3>
                  )}
                  <ul className="mt-3 space-y-2 text-[#5c5c5c]">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#5c5c5c]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="mt-8 lg:mt-auto lg:pt-8">
                <DemoButton />
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
