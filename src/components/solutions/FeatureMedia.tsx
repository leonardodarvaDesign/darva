"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Imagem (ou sequência de imagens) de cada bloco da página Solutions.
// Com mais de uma imagem, elas se revezam com a mesma animação do slider
// da seção Solutions da home (surge com fade + leve zoom).

export type FeatureSlide = {
  src: string;
  alt: string;
  // "screen": print da plataforma, com moldura escura e sombra.
  // "mobile": celulares com fundo transparente, sem moldura.
  // "plain": imagem que já vem com moldura própria (não ganha outra).
  kind?: "screen" | "mobile" | "plain";
  width?: number;
  height?: number;
  // Só em "screen": espessura (px do arquivo) de uma moldura desenhada dentro
  // da própria imagem. Ela é recortada, para a tela ficar igual às outras.
  recorte?: number;
};

// ============================================================================
//  AJUSTES
// ============================================================================

const TEMPO_POR_IMAGEM = 5; // segundos que cada imagem fica na tela
const DURACAO_TRANSICAO = 0.65; // segundos da animação de troca

// ============================================================================

export default function FeatureMedia({
  slides,
  dark = false,
  ativo,
  aoTrocar,
}: {
  slides: FeatureSlide[];
  dark?: boolean; // fundo escuro: bolinhas claras
  // Opcional: quem usa o slider decide qual imagem aparece (ex.: os botões
  // do modal da página Solutions) e é avisado a cada troca.
  ativo?: number;
  aoTrocar?: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [interno, setInterno] = useState(0);
  const active = ativo ?? interno;
  const setActive = (index: number) => {
    setInterno(index);
    aoTrocar?.(index);
  };
  const multiple = slides.length > 1;

  // Só troca de imagem enquanto o bloco está visível na tela.
  useEffect(() => {
    if (!multiple || !inView) return;
    const proxima = (active + 1) % slides.length;
    const id = window.setTimeout(() => {
      setInterno(proxima);
      aoTrocar?.(proxima);
    }, TEMPO_POR_IMAGEM * 1000);
    return () => window.clearTimeout(id);
  }, [multiple, inView, slides.length, active, aoTrocar]);

  return (
    <div ref={ref} className="relative aspect-[744/430] w-full">
      {slides.map((slide, index) => {
        const isActive = index === active;
        const screen = (slide.kind ?? "screen") === "screen";
        const largura = slide.width ?? 2252;
        const altura = slide.height ?? 1300;
        const recorte = slide.recorte ?? 0;
        // Tela com proporção diferente do espaço (744x430): a moldura acompanha
        // a imagem, para não esticar.
        const foraDoPadrao =
          Math.abs(largura / altura / (744 / 430) - 1) > 0.03;
        const maisLarga = largura / altura > 744 / 430;
        const sobraX = `${(-recorte / (largura - 2 * recorte)) * 100}%`;
        const sobraY = `${(-recorte / (altura - 2 * recorte)) * 100}%`;
        return (
          <motion.div
            key={slide.src}
            aria-hidden={!isActive}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive || reduceMotion ? 1 : 0.96,
            }}
            transition={{
              duration: reduceMotion ? 0 : DURACAO_TRANSICAO,
              ease: "easeOut",
            }}
            style={{ zIndex: isActive ? 2 : 1 }}
          >
            {screen ? (
              <div
                className={`relative overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(32,32,32,0.14)] sm:rounded-3xl ${!foraDoPadrao ? "size-full" : maisLarga ? "top-1/2 w-full -translate-y-1/2" : "mx-auto h-full max-w-full"}`}
                style={
                  foraDoPadrao ? { aspectRatio: largura / altura } : undefined
                }
              >
                <div
                  className="absolute"
                  style={{
                    left: sobraX,
                    right: sobraX,
                    top: sobraY,
                    bottom: sobraY,
                  }}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={largura}
                    height={altura}
                    quality={90}
                    sizes="(min-width: 800px) 744px, calc(100vw - 48px)"
                    className="!h-full w-full object-fill"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width ?? 1495}
                height={slide.height ?? 875}
                quality={90}
                sizes="(min-width: 800px) 744px, calc(100vw - 48px)"
                className="!h-full w-full object-contain"
              />
            )}
          </motion.div>
        );
      })}

      {multiple && (
        <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 gap-1.5">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show image ${index + 1} of ${slides.length}`}
              aria-current={index === active}
              onClick={() => setActive(index)}
              className="grid h-6 w-5 cursor-pointer place-items-center"
            >
              <span
                className={[
                  "h-1.5 rounded-full transition-all duration-300",
                  index === active
                    ? "w-5 bg-primary"
                    : dark
                      ? "w-1.5 bg-white/35"
                      : "w-1.5 bg-[#202020]/25",
                ].join(" ")}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
