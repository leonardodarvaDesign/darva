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
  { icon: User, value: "12.345+", label: "Workforce Managed" },
  { icon: Truck, value: "12.345+", label: "Vehicles Managed" },
  { icon: FileCheck, value: "12.345+", label: "Compliance Check" },
  { icon: ReceiptPoundSterling, value: "12.345+", label: "Invoices Processed" },
  { icon: FolderOpen, value: "12.345+", label: "Documents Managed" },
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
const FONTE_NUMERO_CELULAR = 24; // "12.345+"
const FONTE_NUMERO_DESKTOP = 30;
const FONTE_LEGENDA_CELULAR = 13; // "Workforce Managed"
const FONTE_LEGENDA_DESKTOP = 16;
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
      className="py-20 sm:py-28 lg:py-36"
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
              "mt-3 leading-[1.4] tracking-[-0.01em] sm:mt-4",
              "transition-colors ease-out",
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
            Cada card tem a própria borda (as bordas vizinhas se sobrepõem com
            margem -1px), assim a linha aparece junto com o card na animação.
            Celular: 2 colunas (o último card ocupa a linha toda)
            Tablet (≥768px): 3 colunas em cima, 2 embaixo
            Desktop (≥1280px): 5 colunas
          */}
          <ul className="mt-3 grid grid-cols-2 pl-px pt-px sm:mt-4 md:grid-cols-6 xl:grid-cols-5">
            {KPIS.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <motion.li
                  key={kpi.label}
                  className={[
                    "-ml-px -mt-px flex flex-col justify-center gap-1 border border-white/35 px-4 py-4 transition-colors sm:px-5 sm:py-5 xl:px-4 hover:bg-white/5",
                    // celular: último card ocupa as 2 colunas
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
                  <div className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-[1em] shrink-0 text-white"
                      style={{
                        fontSize: fluidSize(
                          FONTE_NUMERO_CELULAR,
                          FONTE_NUMERO_DESKTOP,
                        ),
                      }}
                    />
                    <span
                      className="font-medium leading-none tracking-tight text-white tabular-nums"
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
                  </div>
                  <span
                    className="mt-1 leading-snug text-white/75"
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