"use client";

import Container from "@/src/components/ui/Container";
import { fluidSize } from "@/src/components/ui/fluidSize";
import {
  FileCheck,
  FolderOpen,
  ReceiptPoundSterling,
  Truck,
  User,
  type LucideIcon,
} from "lucide-react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Bloco "Our Impact" (KPIs), usado na home (dentro de "What is DARVA?") e na
// página Mobile (faixa azul). O que mudar aqui muda nas duas páginas.

// Números do bloco "Our Impact". Mude o texto entre aspas de `value` e `label`.
const KPIS: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: User, value: "88.678+", label: "Workforce Managed" },
  { icon: Truck, value: "65.696+", label: "Vehicles Managed" },
  { icon: FileCheck, value: "189.648+", label: "Compliance Check" },
  {
    icon: ReceiptPoundSterling,
    value: "155.324+",
    label: "Invoices Processed",
  },
  { icon: FolderOpen, value: "232.456+", label: "Documents Managed" },
];

// ============================================================================
//  AJUSTES — mude só os números abaixo. Salve o arquivo e veja no navegador.
// ============================================================================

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

// --- Cores: "dark" = fundo escuro (home); "primary" = fundo azul (Mobile) ---
const CORES = {
  dark: {
    titulo: "text-primary",
    icone: "text-white",
    numero: "text-primary",
    legenda: "text-white",
  },
  primary: {
    titulo: "text-[#0B1D1F]",
    icone: "text-[#0B1D1F]",
    numero: "text-[#0B1D1F]",
    legenda: "text-[#0B1D1F]",
  },
};

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

// Faixa com fundo na cor primária, para usar sozinha em uma página.
export default function OurImpact() {
  return (
    <section className="bg-primary py-14 sm:py-20">
      <Container>
        <ImpactKpis tone="primary" />
      </Container>
    </section>
  );
}

export function ImpactKpis({
  tone = "dark",
  canStart = true,
  className,
}: {
  tone?: keyof typeof CORES;
  canStart?: boolean; // false = espera (ex.: o texto acima terminar)
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const showKpis = (canStart && inView) || !!reduceMotion;
  const cor = CORES[tone];
  const Heading = tone === "dark" ? motion.h3 : motion.h2;
  const kpiTransition = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_DE_CADA_KPI,
    delay: reduceMotion ? 0 : ESPERA_ANTES_DOS_KPIS + delay,
    ease: "easeOut" as const,
  });

  return (
    <div ref={ref} className={className}>
      <Heading
        className={`text-sm font-semibold uppercase tracking-[0.14em] ${cor.titulo}`}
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
      </Heading>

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
                className={`size-[1em] shrink-0 ${cor.icone}`}
                style={{
                  fontSize: fluidSize(
                    TAMANHO_ICONE_CELULAR,
                    TAMANHO_ICONE_DESKTOP,
                  ),
                }}
              />
              <span
                className={`mt-2 whitespace-nowrap font-normal leading-none tracking-tight tabular-nums sm:mt-3 ${cor.numero}`}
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
                    ESPERA_ANTES_DOS_KPIS + 0.2 + index * INTERVALO_ENTRE_KPIS
                  }
                  instant={!!reduceMotion}
                />
              </span>
              <span
                className={`mt-2 leading-snug ${cor.legenda}`}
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
