"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

// ============================================================================
//  Animação de entrada: o conteúdo aparece suavemente ao rolar a página.
//  AJUSTES — mude só os números abaixo.
// ============================================================================

const DURACAO = 0.7; // tempo da animação (segundos)
const DISTANCIA = 28; // quanto o conteúdo sobe ao aparecer (px)
const MARGEM = "0px 0px -12% 0px"; // começa quando entra 12% acima do fim da tela

// Elementos HTML que podem ser animados.
const ELEMENTOS = {
  div: motion.div,
  header: motion.header,
  article: motion.article,
  li: motion.li,
  p: motion.p,
  h2: motion.h2,
  figcaption: motion.figcaption,
  blockquote: motion.blockquote,
};

export default function Reveal({
  as = "div",
  id,
  className,
  delay = 0,
  distancia = DISTANCIA,
  children,
}: {
  as?: keyof typeof ELEMENTOS;
  id?: string;
  className?: string;
  delay?: number; // espera antes de aparecer (segundos), para itens em sequência
  distancia?: number; // 0 = só aparece, sem subir
  children: ReactNode;
}) {
  const Elemento = ELEMENTOS[as] as typeof motion.div;
  return (
    // "user": para quem pediu menos movimento no aparelho, só o fade.
    <MotionConfig reducedMotion="user">
      <Elemento
        id={id}
        className={className}
        initial={{ opacity: 0, y: distancia }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: MARGEM }}
        transition={{ duration: DURACAO, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Elemento>
    </MotionConfig>
  );
}
