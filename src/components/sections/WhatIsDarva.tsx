"use client";

import Container from "@/src/components/ui/Container";
import { ImpactKpis } from "@/src/components/sections/OurImpact";
import { fluidSize } from "@/src/components/ui/fluidSize";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

// O texto é revelado trecho a trecho. Os trechos com `highlight` ficam em
// bold itálico depois que todo o texto terminou de aparecer.
const SEGMENTS: { text: string; highlight?: boolean }[] = [
  { text: "All-in-one logistics management platform", highlight: true },
  { text: " designed to simplify the way businesses operate." },
  {
    text: " From recruitment and workforce management to fleet, compliance, operations and finance.",
  },
  { text: " Connects every department, " },
  {
    text: "eliminating fragmented systems and bringing your entire business together.",
    highlight: true,
  },
];

// ============================================================================
//  AJUSTES — mude só os números abaixo. Salve o arquivo e veja no navegador.
// ============================================================================

// --- Tamanho da fonte do texto (em pixels) ---
// O tamanho cresce sozinho entre o celular e o desktop.
const FONTE_TEXTO_CELULAR = 16; // tamanho em telas pequenas (celular)
const FONTE_TEXTO_DESKTOP = 24; // tamanho em telas grandes (computador)

// --- Tamanho da fonte do título "WHAT IS DARVA?" (em pixels) ---
const FONTE_TITULO_CELULAR = 14;
const FONTE_TITULO_DESKTOP = 14;

// --- Tempo da animação (em segundos; 0.5 = meio segundo) ---
const DURACAO_TITULO = 0.6; // quanto tempo o título leva para aparecer
const ESPERA_ANTES_DO_TEXTO = 0.45; // pausa entre o título e o 1º trecho
const INTERVALO_ENTRE_TRECHOS = 0.45; // tempo entre um trecho e o próximo
const DURACAO_DE_CADA_TRECHO = 0.7; // quanto tempo cada trecho leva para aparecer
const DURACAO_MUDANCA_COR = 0.7; // cinza → preto e frases em negrito

// --- Cores (fundo escuro, continuando o tom final da hero) ---
const COR_FUNDO = "#0A2427";

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

const TITLE_DURATION = DURACAO_TITULO;
const SEGMENT_START = ESPERA_ANTES_DO_TEXTO;
const SEGMENT_STAGGER = INTERVALO_ENTRE_TRECHOS;
const SEGMENT_DURATION = DURACAO_DE_CADA_TRECHO;

export default function WhatIsDarva() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [textRevealed, setTextRevealed] = useState(false);

  const show = inView || !!reduceMotion;
  const highlighted = textRevealed || !!reduceMotion;
  const lastIndex = SEGMENTS.length - 1;

  return (
    <section
      id="what-is-darva"
      aria-labelledby="what-is-darva-title"
      className="py-20 sm:py-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-[max(96px,12svh)] lg:pb-[clamp(40px,8svh,144px)]"
      style={{ backgroundColor: COR_FUNDO }}
    >
      <Container>
        <div ref={ref} className="max-w-[1126px]">
          <motion.h2
            id="what-is-darva-title"
            className="text-sm font-semibold uppercase tracking-[0.14em] text-primary"
            style={{
              fontSize: fluidSize(FONTE_TITULO_CELULAR, FONTE_TITULO_DESKTOP),
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: reduceMotion ? 0 : TITLE_DURATION,
              ease: "easeOut",
            }}
          >
            What is DARVA?
          </motion.h2>

          <p
            className={[
              // Celular (<640px): entrelinha maior e semi-bold para facilitar a leitura.
              "mt-3 leading-[1.4] tracking-[-0.01em] max-sm:leading-[1.65] max-sm:regular sm:mt-4",
              "transition-colors ease-out ",
              highlighted
                ? "not-italic text-white"
                : "italic text-white/55",
            ].join(" ")}
            style={{
              fontSize: fluidSize(FONTE_TEXTO_CELULAR, FONTE_TEXTO_DESKTOP),
              transitionDuration: `${DURACAO_MUDANCA_COR}s`,
            }}
          >
            {SEGMENTS.map((segment, index) => (
              <motion.span
                key={index}
                className={
                  segment.highlight
                    ? [
                        "transition-[font-weight] ease-out",
                        highlighted ? "font-bold italic" : "font-normal",
                      ].join(" ")
                    : undefined
                }
                style={
                  segment.highlight
                    ? { transitionDuration: `${DURACAO_MUDANCA_COR}s` }
                    : undefined
                }
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={
                  show
                    ? { opacity: 1, filter: "blur(0px)" }
                    : { opacity: 0, filter: "blur(6px)" }
                }
                transition={{
                  duration: reduceMotion ? 0 : SEGMENT_DURATION,
                  delay: reduceMotion
                    ? 0
                    : SEGMENT_START + index * SEGMENT_STAGGER,
                  ease: "easeOut",
                }}
                onAnimationComplete={
                  index === lastIndex && show
                    ? () => setTextRevealed(true)
                    : undefined
                }
              >
                {segment.text}
              </motion.span>
            ))}
          </p>

          
        </div>

        {/* Our Impact — 32px (mt-8) abaixo do bloco anterior.
            Números, tamanhos e tempos: src/components/sections/OurImpact.tsx */}
        <ImpactKpis canStart={textRevealed} className="mt-8" />
      </Container>
    </section>
  );
}
