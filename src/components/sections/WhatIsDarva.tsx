"use client";

import Container from "@/src/components/ui/Container";
import {
  ArrowDown,
  FileCheck,
  FolderOpen,
  ReceiptPoundSterling,
  Truck,
  User,
  type LucideIcon,
} from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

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

// Números do bloco "Our Impact". Mude o texto entre aspas de `value` e `label`.
const KPIS: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: User, value: "88.678+", label: "Workforce Managed" },
  { icon: Truck, value: "65.696+", label: "Vehicles Managed" },
  { icon: FileCheck, value: "189.648+", label: "Compliance Check" },
  { icon: ReceiptPoundSterling, value: "155.324+", label: "Invoices Processed" },
  { icon: FolderOpen, value: "232.456+", label: "Documents Managed" },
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

// --- Bloco "Our Impact" (KPIs) ---
const FONTE_TITULO_KPIS_CELULAR = 14; // "OUR IMPACT"
const FONTE_TITULO_KPIS_DESKTOP = 14;
const TAMANHO_ICONE_CELULAR = 22; // ícone acima do número
const TAMANHO_ICONE_DESKTOP = 26;
const FONTE_NUMERO_CELULAR = 28; // "12.345+"
const FONTE_NUMERO_DESKTOP = 36;
const FONTE_LEGENDA_CELULAR = 13; // "Workforce Managed"
const FONTE_LEGENDA_DESKTOP = 15;
const ESPERA_ANTES_DOS_KPIS = 0.2; // pausa depois que o texto terminou
const INTERVALO_ENTRE_KPIS = 0.25; // tempo entre um card e o próximo
const DURACAO_DE_CADA_KPI = 0.6; // quanto tempo cada card leva para aparecer
const DURACAO_CONTAGEM = 1.8; // quanto tempo o número leva contando de 0 até o valor

// --- Cores (fundo escuro, continuando o tom final da hero) ---
const COR_FUNDO = "#0A2427";

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

const TITLE_DURATION = DURACAO_TITULO;
const SEGMENT_START = ESPERA_ANTES_DO_TEXTO;
const SEGMENT_STAGGER = INTERVALO_ENTRE_TRECHOS;
const SEGMENT_DURATION = DURACAO_DE_CADA_TRECHO;

// Cria um tamanho que cresce de forma suave entre 375px e 1280px de tela.
function fluidSize(min: number, max: number) {
  const slope = (max - min) / (1280 - 375);
  const base = min - slope * 375;
  return `clamp(${min}px, ${base.toFixed(2)}px + ${(slope * 100).toFixed(3)}vw, ${max}px)`;
}

export default function WhatIsDarva() {
  const ref = useRef<HTMLDivElement>(null);
  const kpisRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const kpisInView = useInView(kpisRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const [textRevealed, setTextRevealed] = useState(false);

  const show = inView || !!reduceMotion;
  const highlighted = textRevealed || !!reduceMotion;
  // Os KPIs só começam depois do texto e quando o bloco está visível na tela.
  const showKpis = (textRevealed && kpisInView) || !!reduceMotion;
  const kpiTransition = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_DE_CADA_KPI,
    delay: reduceMotion ? 0 : ESPERA_ANTES_DOS_KPIS + delay,
    ease: "easeOut" as const,
  });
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

        {/* Our Impact — 32px (mt-8) abaixo do bloco anterior */}
        <div ref={kpisRef} className="mt-8">
          <motion.h3
            className="text-sm font-semibold uppercase tracking-[0.14em] text-primary"
            style={{
              fontSize: fluidSize(
                FONTE_TITULO_KPIS_CELULAR,
                FONTE_TITULO_KPIS_DESKTOP,
              ),
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={showKpis ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={kpiTransition(0)}
          >
            Our Impact
          </motion.h3>

          {/*
            Celular: 2 colunas (o último KPI fica centralizado embaixo)
            Tablet (≥768px): 3 em cima, 2 embaixo
            Desktop (≥1280px): 5 lado a lado
          */}
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-8 md:grid-cols-6 xl:grid-cols-5">
            {KPIS.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <motion.li
                  key={kpi.label}
                  className={[
                    "flex flex-col items-center text-center",
                    // celular: último KPI ocupa as 2 colunas (fica no centro)
                    index === KPIS.length - 1 ? "col-span-2" : "",
                    // tablet: 3 em cima (2/6 cada), 2 embaixo (3/6 cada)
                    index < 3 ? "md:col-span-2" : "md:col-span-3",
                    "xl:col-span-1",
                  ].join(" ")}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={
                    showKpis
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 16, filter: "blur(6px)" }
                  }
                  transition={kpiTransition(0.2 + index * INTERVALO_ENTRE_KPIS)}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-[1em] shrink-0 text-white"
                    style={{
                      fontSize: fluidSize(TAMANHO_ICONE_CELULAR, TAMANHO_ICONE_DESKTOP),
                    }}
                  />
                  <span
                    className="mt-2 whitespace-nowrap font-normal leading-none tracking-tight text-primary tabular-nums sm:mt-3"
                    style={{
                      fontSize: fluidSize(
                        FONTE_NUMERO_CELULAR,
                        FONTE_NUMERO_DESKTOP,
                      ),
                    }}
                  >
                    <CountUp
                      value={kpi.value}
                      start={showKpis}
                      delay={
                        ESPERA_ANTES_DOS_KPIS +
                        0.2 +
                        index * INTERVALO_ENTRE_KPIS
                      }
                      instant={!!reduceMotion}
                    />
                  </span>
                  <span
                    className="mt-2 leading-snug text-white"
                    style={{
                      fontSize: fluidSize(
                        FONTE_LEGENDA_CELULAR,
                        FONTE_LEGENDA_DESKTOP,
                      ),
                    }}
                  >
                    {kpi.label}
                  </span>
                </motion.li>
              );
            })}

          </ul>
        </div>
      </Container>
    </section>
  );
}

// Conta de 0 até o número de `value` (ex.: "12.345+" → 0, 1.204, … 12.345+).
// Mantém o mesmo separador de milhar e o texto antes/depois do número.
function CountUp({
  value,
  start,
  delay,
  instant,
}: {
  value: string;
  start: boolean;
  delay: number;
  instant: boolean;
}) {
  const match = value.match(/^(\D*)(\d[\d.,]*)(\D*)$/);
  const prefix = match?.[1] ?? "";
  const numberText = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const separator = numberText.match(/[.,]/)?.[0] ?? "";
  const target = Number(numberText.replace(/[.,]/g, "")) || 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start || instant || !match) return;
    const controls = animate(0, target, {
      duration: DURACAO_CONTAGEM,
      delay,
      ease: "easeOut",
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, instant, target, delay]);

  // Valor fora do padrão (sem número): mostra o texto como está.
  if (!match) return <>{value}</>;

  const format = (n: number) =>
    separator
      ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator)
      : String(n);
  const shown = instant ? target : current;

  return (
    // O valor final fica invisível por baixo, reservando a largura, para o
    // card não "pular" enquanto os dígitos crescem.
    <span className="inline-grid">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {prefix}
        {format(shown)}
        {suffix}
      </span>
    </span>
  );
}