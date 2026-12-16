"use client";

import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

// ============================================================================
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Why DARVA?";
const BOTAO = "Book a Free Demo";

// Os números (01, 02…) são gerados sozinhos, na ordem da lista.
const MOTIVOS = [
  "One centralised platform",
  "Intelligent process automation",
  "Real-time operational visibility",
  "Reduced administrative workload",
];

// ============================================================================
//  AJUSTES — mude só os números abaixo.
// ============================================================================

const COR_FUNDO = "#0B1D1F";
const DURACAO_ENTRADA = 0.6; // tempo de cada elemento aparecendo (segundos)
const INTERVALO_ENTRE_CARDS = 0.12; // tempo entre um card e o próximo

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

export default function WhyDarva() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const show = inView || !!reduceMotion;
  const enter = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_ENTRADA,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });
  const hidden = { opacity: 0, y: 16 };
  const visible = { opacity: 1, y: 0 };

  return (
    <section
      // id "contact": âncora dos links "Contact Us", "See Plans" e "/#contact"
      id="contact"
      aria-labelledby="why-darva-title"
      className="py-20 sm:py-28"
      style={{ backgroundColor: COR_FUNDO }}
    >
      <Container>
        <div ref={ref} className="mx-auto max-w-[960px] text-center">
          <motion.h2
            id="why-darva-title"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-primary"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0)}
          >
            {ETIQUETA}
          </motion.h2>

          <ul className="mt-4 grid gap-3 text-left sm:grid-cols-2 sm:gap-4">
            {MOTIVOS.map((motivo, index) => (
              <motion.li
                key={motivo}
                className="rounded-2xl border border-white/60 px-4 py-4 sm:px-5 sm:py-5"
                initial={hidden}
                animate={show ? visible : hidden}
                transition={enter(0.15 + index * INTERVALO_ENTRE_CARDS)}
              >
                <span
                  aria-hidden="true"
                  className="block font-display text-xl leading-none text-white/45 sm:text-2xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 block font-display text-xl leading-snug text-white sm:text-[22px] lg:text-2xl">
                  {motivo}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="mt-8"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0.15 + MOTIVOS.length * INTERVALO_ENTRE_CARDS)}
          >
            <Button
              type="button"
              onClick={() => setIsDemoModalOpen(true)}
              className="!max-h-none !min-h-10 !rounded-lg !px-10 max-sm:!w-full shadow-[0_6px_16px_rgba(85,197,208,0.35)]"
            >
              {BOTAO}
            </Button>
          </motion.div>
        </div>
      </Container>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
