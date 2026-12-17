"use client";

import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import { FileCheck, Layers } from "lucide-react";
import {
  animate,
  easeInOut,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type TargetAndTransition,
} from "motion/react";
import { useEffect, useRef, useState, type ComponentType } from "react";

// ============================================================================
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Why DARVA?";
const BOTAO = "Book a Free Demo";

// Os números (01, 02…) são gerados sozinhos, na ordem da lista.
// "titulo": texto grande do card. "subtitulo": aparece no card em destaque.
// "icone": um dos ícones da lista ICONES, mais abaixo.
const MOTIVOS = [
  {
    icone: "plataforma",
    titulo: "One centralised platform",
    subtitulo:
      "Onboarding, operations, compliance, finance, payments, training and fleet management, all in one place.",
  },
  {
    icone: "automacao",
    titulo: "Intelligent process automation",
    subtitulo:
      "Automated document checks, notifications and workflows that save hours of admin every week.",
  },
  {
    icone: "tempoReal",
    titulo: "Real-time operational visibility",
    subtitulo:
      "Live dashboards and KPIs across every depot, contractor and vehicle, always up to date.",
  },
  {
    icone: "reducao",
    titulo: "Up to 80% of human resources reduction",
    subtitulo:
      "Less manual admin, fewer spreadsheets and leaner back-office teams as your business grows.",
  },
] as const;

// ============================================================================
//  AJUSTES — mude só os números abaixo.
// ============================================================================

const COR_FUNDO = "#0B1D1F";
const DURACAO_ENTRADA = 0.6; // tempo de cada elemento aparecendo (segundos)
const INTERVALO_ENTRE_CARDS = 0.12; // tempo entre um card e o próximo
const CARD_INICIAL = 0; // card que começa em destaque (0 = o primeiro)
const LARGURA_CARD_DESTAQUE = 1.9; // no desktop, quantas vezes mais largo fica o card em destaque
const DURACAO_EXPANSAO = 0.45; // tempo do card crescendo/encolhendo (segundos)

// Animação do card 01 (blocos aparecem, se juntam e viram um monitor)
const BLOCOS_CARD_01 = 4; // quantos blocos aparecem
const DURACAO_CICLO_CARD_01 = 6.5; // segundos de cada repetição da animação
const ESPESSURA_CONTORNO_CARD_01 = 0; // espessura da linha dos blocos (em pixels)

// Animação do card 02 (documento se desenha: linhas, preenchimento e check)
const DURACAO_CICLO_CARD_02 = 5; // segundos de cada repetição da animação
const ESPESSURA_LINHA_CARD_02 = 1.5; // espessura das linhas do documento (em pixels)
const ESPESSURA_CHECK_CARD_02 = 2.5; // espessura do símbolo de check (em pixels)

// Animação do card 03 (gráfico: eixos e depois as barras)
const DURACAO_CICLO_CARD_03 = 5; // segundos de cada repetição da animação
const ESPESSURA_EIXOS_CARD_03 = 2; // espessura dos eixos (em unidades do desenho)

// Animação do card 04 (velocímetro acelera e erros ✕ viram acertos ✓)
const DURACAO_CICLO_CARD_04 = 5.5; // segundos de cada repetição da animação
const ESPESSURA_LINHA_CARD_04 = 2; // espessura das linhas (em unidades do desenho)

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

// Ícone "chart-bar" (public/chart-bar.svg) desenhado no código, para herdar a
// cor do card como os outros ícones.
function IconeGrafico({
  size = 24,
  strokeWidth = 1.25,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth * (20 / 24)}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 10.8333C2.5 10.6123 2.5878 10.4004 2.74408 10.2441C2.90036 10.0878 3.11232 10 3.33333 10H6.66667C6.88768 10 7.09964 10.0878 7.25592 10.2441C7.4122 10.4004 7.5 10.6123 7.5 10.8333V15.8333C7.5 16.0543 7.4122 16.2663 7.25592 16.4226C7.09964 16.5789 6.88768 16.6667 6.66667 16.6667H3.33333C3.11232 16.6667 2.90036 16.5789 2.74408 16.4226C2.5878 16.2663 2.5 16.0543 2.5 15.8333V10.8333Z" />
      <path d="M12.5 7.50033C12.5 7.27931 12.5878 7.06735 12.7441 6.91107C12.9004 6.75479 13.1123 6.66699 13.3333 6.66699H16.6667C16.8877 6.66699 17.0996 6.75479 17.2559 6.91107C17.4122 7.06735 17.5 7.27931 17.5 7.50033V15.8337C17.5 16.0547 17.4122 16.2666 17.2559 16.4229C17.0996 16.5792 16.8877 16.667 16.6667 16.667H13.3333C13.1123 16.667 12.9004 16.5792 12.7441 16.4229C12.5878 16.2666 12.5 16.0547 12.5 15.8337V7.50033Z" />
      <path d="M7.5 4.16634C7.5 3.94533 7.5878 3.73337 7.74408 3.57709C7.90036 3.42081 8.11232 3.33301 8.33333 3.33301H11.6667C11.8877 3.33301 12.0996 3.42081 12.2559 3.57709C12.4122 3.73337 12.5 3.94533 12.5 4.16634V15.833C12.5 16.054 12.4122 16.266 12.2559 16.4223C12.0996 16.5785 11.8877 16.6663 11.6667 16.6663H8.33333C8.11232 16.6663 7.90036 16.5785 7.74408 16.4223C7.5878 16.266 7.5 16.054 7.5 15.833V4.16634Z" />
      <path d="M3.33301 16.667H14.9997" />
    </svg>
  );
}

// Card 03 — "visão em tempo real": um gráfico se monta.
// 1º os eixos se desenham, 2º as barras crescem uma de cada vez. Depois recomeça.
// O desenho fica num quadro de 120 × 72 (mesma altura das outras animações).
const ALTURAS_BARRAS_CARD_03 = [0.26, 0.48, 0.79, 0.98]; // altura de cada barra (0 a 1)

function CenaGrafico() {
  // Relógio único de 0 a 1 que se repete (mesma técnica do card 02).
  const tempo = useMotionValue(0);
  useEffect(() => {
    const relogio = animate(tempo, 1, {
      duration: DURACAO_CICLO_CARD_03,
      ease: "linear",
      repeat: Infinity,
    });
    return () => relogio.stop();
  }, [tempo]);

  // Momentos do ciclo (0 = começo, 1 = fim).
  const EIXOS = [0.03, 0.25]; // eixos se desenham
  const PRIMEIRA_BARRA = 0.3; // quando a 1ª barra começa a crescer
  const ENTRE_BARRAS = 0.08; // intervalo entre uma barra e a próxima
  const CRESCER = 0.14; // quanto tempo cada barra leva para crescer
  const SOME = [0.88, 0.97]; // tudo some antes de recomeçar

  const suave = { ease: easeInOut };
  const eixos = useTransform(tempo, EIXOS, [0, 1], suave);
  const visivel = useTransform(tempo, SOME, [1, 0], suave);
  const b0 = useTransform(
    tempo,
    [PRIMEIRA_BARRA, PRIMEIRA_BARRA + CRESCER],
    [0, 1],
    suave,
  );
  const b1 = useTransform(
    tempo,
    [PRIMEIRA_BARRA + ENTRE_BARRAS, PRIMEIRA_BARRA + ENTRE_BARRAS + CRESCER],
    [0, 1],
    suave,
  );
  const b2 = useTransform(
    tempo,
    [
      PRIMEIRA_BARRA + 2 * ENTRE_BARRAS,
      PRIMEIRA_BARRA + 2 * ENTRE_BARRAS + CRESCER,
    ],
    [0, 1],
    suave,
  );
  const b3 = useTransform(
    tempo,
    [
      PRIMEIRA_BARRA + 3 * ENTRE_BARRAS,
      PRIMEIRA_BARRA + 3 * ENTRE_BARRAS + CRESCER,
    ],
    [0, 1],
    suave,
  );
  const crescimento = [b0, b1, b2, b3];

  // Geometria do gráfico (em unidades do quadro 120 × 72).
  const base = 68; // linha do eixo horizontal
  const topo = 4; // topo do eixo vertical
  const larguraBarra = 15;
  const inicioBarras = 18;
  const espacoBarras = 25;

  return (
    <span
      aria-hidden="true"
      className="flex h-16 w-full justify-center sm:h-[72px]"
    >
      <motion.svg
        viewBox="0 0 120 72"
        className="h-full w-auto overflow-visible"
        fill="none"
        style={{ opacity: visivel }}
      >
        {/* Barras (crescem de baixo para cima, uma de cada vez) */}
        {ALTURAS_BARRAS_CARD_03.slice(0, 4).map((altura, i) => {
          const h = (base - topo - 2) * altura;
          return (
            <motion.rect
              key={i}
              x={inicioBarras + i * espacoBarras}
              y={base - h}
              width={larguraBarra}
              height={h}
              fill="rgba(255,255,255,0.55)"
              style={{
                scaleY: crescimento[i],
                transformBox: "fill-box",
                transformOrigin: "bottom",
              }}
            />
          );
        })}

        {/* Eixos (se desenham primeiro: vertical e depois horizontal) */}
        <motion.path
          d={`M6 ${topo} V${base} H116`}
          stroke="#ffffff"
          strokeWidth={ESPESSURA_EIXOS_CARD_03}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: eixos }}
        />
      </motion.svg>
    </span>
  );
}

// Ícone "gauge" (public/gauge.svg) desenhado no código, para herdar a cor do card.
function IconeGauge({
  size = 24,
  strokeWidth = 1.25,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth * (20 / 24)}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10.0003 11.6667L13.3337 8.33341M2.78366 15.8334C2.05217 14.5666 1.66705 13.1295 1.66699 11.6667C1.66694 10.2038 2.05195 8.76673 2.78334 7.49986C3.51473 6.23298 4.56672 5.18095 5.83357 4.44952C7.10042 3.71808 8.53748 3.33301 10.0003 3.33301C11.4632 3.33301 12.9002 3.71808 14.1671 4.44952C15.4339 5.18095 16.4859 6.23298 17.2173 7.49986C17.9487 8.76673 18.3337 10.2038 18.3337 11.6667C18.3336 13.1295 17.9485 14.5666 17.217 15.8334" />
    </svg>
  );
}

// Card 04 — "agilidade e menos erros": um velocímetro acelera e, ao lado,
// tarefas com ✕ (erro) viram ✓ (certo), uma de cada vez. Depois recomeça.
// O desenho fica num quadro de 120 × 72 (mesma altura das outras animações).
function CenaGauge() {
  // Relógio único de 0 a 1 que se repete (mesma técnica dos cards 02 e 03).
  const tempo = useMotionValue(0);
  useEffect(() => {
    const relogio = animate(tempo, 1, {
      duration: DURACAO_CICLO_CARD_04,
      ease: "linear",
      repeat: Infinity,
    });
    return () => relogio.stop();
  }, [tempo]);

  // Momentos do ciclo (0 = começo, 1 = fim).
  const ARCO = [0.03, 0.22]; // arco do velocímetro se desenha
  const TAREFAS = [0.12, 0.28]; // linhas de tarefa aparecem (com ✕)
  const PONTEIRO = [0.25, 0.55, 0.63]; // ponteiro sobe, passa um pouco e assenta
  const PRIMEIRO_CHECK = 0.42; // quando o 1º ✕ vira ✓
  const ENTRE_CHECKS = 0.09; // intervalo entre um ✓ e o próximo
  const SOME = [0.88, 0.97]; // tudo some antes de recomeçar

  const suave = { ease: easeInOut };
  const arco = useTransform(tempo, ARCO, [0, 1], suave);
  const tarefas = useTransform(tempo, TAREFAS, [0, 1], suave);
  const ponteiroVisivel = useTransform(
    tempo,
    [ARCO[1] - 0.04, ARCO[1] + 0.03],
    [0, 1],
  );
  // Ângulo do ponteiro: -120° (lento, à esquerda) até ~75° (rápido, à direita).
  const giro = useTransform(tempo, PONTEIRO, [-120, 88, 75], suave);
  const visivel = useTransform(tempo, SOME, [1, 0], suave);

  // Geometria (unidades do quadro 120 × 72).
  const cx = 32; // centro do velocímetro
  const cy = 42;
  const r = 28;
  const ponta = {
    x: cx - r * Math.cos(Math.PI / 6),
    y: cy + r * Math.sin(Math.PI / 6),
  };
  const fim = { x: cx + r * Math.cos(Math.PI / 6), y: ponta.y };

  return (
    <span
      aria-hidden="true"
      className="flex h-16 w-full justify-center sm:h-[72px]"
    >
      <motion.svg
        viewBox="0 0 120 72"
        className="h-full w-auto overflow-visible"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: visivel }}
      >
        {/* Arco do velocímetro */}
        <motion.path
          d={`M${ponta.x} ${ponta.y} A${r} ${r} 0 1 1 ${fim.x} ${fim.y}`}
          stroke="#ffffff"
          strokeWidth={ESPESSURA_LINHA_CARD_04}
          style={{ pathLength: arco }}
        />
        {/* Ponteiro: gira em volta do centro do velocímetro.
            O grupo tem uma linha invisível do lado oposto, para que o centro
            do grupo fique exatamente no centro do velocímetro (ponto do giro). */}
        <motion.g style={{ rotate: giro, opacity: ponteiroVisivel }}>
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy + r - 8}
            stroke="transparent"
          />
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy - r + 8}
            stroke="#ffffff"
            strokeWidth={ESPESSURA_LINHA_CARD_04 + 0.5}
          />
        </motion.g>
        <motion.circle
          cx={cx}
          cy={cy}
          r={3.5}
          fill="rgba(255,255,255,0.55)"
          style={{ opacity: ponteiroVisivel }}
        />

        {/* Tarefas: ✕ viram ✓, uma de cada vez */}
        <motion.g style={{ opacity: tarefas }}>
          {[18, 36, 54].map((y, i) => (
            <LinhaTarefa
              key={y}
              tempo={tempo}
              y={y}
              inicio={PRIMEIRO_CHECK + i * ENTRE_CHECKS}
            />
          ))}
        </motion.g>
      </motion.svg>
    </span>
  );
}

// Uma linha de tarefa do card 04: marcador (✕ que vira ✓) + traço do texto.
function LinhaTarefa({
  tempo,
  y,
  inicio,
}: {
  tempo: MotionValue<number>;
  y: number;
  inicio: number;
}) {
  const suave = { ease: easeInOut };
  const erroSome = useTransform(tempo, [inicio, inicio + 0.04], [1, 0], suave);
  const check = useTransform(
    tempo,
    [inicio + 0.02, inicio + 0.09],
    [0, 1],
    suave,
  );
  const x = 74; // começo da linha de tarefa
  return (
    <g>
      {/* ✕ cinza (erro) */}
      <motion.path
        d={`M${x} ${y - 4} L${x + 8} ${y + 4} M${x + 8} ${y - 4} L${x} ${y + 4}`}
        stroke="rgba(11,29,31,0.4)"
        strokeWidth={ESPESSURA_LINHA_CARD_04}
        style={{ opacity: erroSome }}
      />
      {/* ✓ branco (certo) */}
      <motion.path
        d={`M${x - 1} ${y} L${x + 3} ${y + 4} L${x + 10} ${y - 4}`}
        stroke="#ffffff"
        strokeWidth={ESPESSURA_LINHA_CARD_04}
        style={{ pathLength: check }}
      />
      {/* Traço que representa a tarefa */}
      <line
        x1={x + 16}
        y1={y}
        x2={116}
        y2={y}
        stroke="rgba(255,255,255,0.55)"
        strokeWidth={4}
      />
    </g>
  );
}

// Ícone de cada card e a animação que ele faz enquanto o card está em destaque.
const ICONES: Record<
  (typeof MOTIVOS)[number]["icone"],
  {
    Icone: ComponentType<{ size?: number; strokeWidth?: number }>;
    animacao: TargetAndTransition;
  }
> = {
  // Camadas subindo e descendo: tudo junto numa plataforma só.
  plataforma: {
    Icone: Layers,
    animacao: {
      y: [0, -5, 0],
      transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
    },
  },
  // Documento com check (em destaque, usa a animação CenaDocumento).
  automacao: {
    Icone: FileCheck,
    animacao: {
      y: [0, -3, 0],
      transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
    },
  },
  // Gráfico de barras (em destaque, usa a animação CenaGrafico).
  tempoReal: {
    Icone: IconeGrafico,
    animacao: {
      y: [0, -3, 0],
      transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
    },
  },
  // Velocímetro (em destaque, usa a animação CenaGauge).
  reducao: {
    Icone: IconeGauge,
    animacao: {
      y: [0, -3, 0],
      transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
    },
  },
};

// Card 01 — "centralizamos tudo": blocos no formato do ícone aparecem um de
// cada vez espalhados na horizontal, se juntam no centro formando um só e
// giram até virar um monitor 16:9. Ao terminar, a animação recomeça.
function CenaCentralizar() {
  const total = BLOCOS_CARD_01;
  const ciclo = {
    duration: DURACAO_CICLO_CARD_01,
    ease: "easeInOut" as const,
    repeat: Infinity,
  };
  // Momentos do ciclo (0 = começo, 1 = fim).
  const JUNTA = [0.4, 0.5]; // blocos andam até o centro
  const CRESCE = 0.56; // bloco único cresce um pouco
  const GIRA = 0.62; // bloco tomba (fica de lado) e some
  const MONITOR = [0.6, 0.72]; // monitor gira até ficar de frente
  const SOME = 0.92; // monitor começa a sumir

  return (
    <span
      aria-hidden="true"
      className="relative block h-16 w-full sm:h-[72px]"
      style={{ perspective: 500 }}
    >
      {Array.from({ length: total }, (_, i) => {
        // Posição de cada bloco (em % da largura do card).
        const posicao = ((i + 0.5) / total) * 100;
        // Quanto o bloco anda até o centro do card.
        const ateOCentro = `${50 - posicao}%`;
        // Momento em que o bloco aparece.
        const aparece = 0.03 + i * (0.3 / total);
        return (
          // Camada da largura do card: anda até o centro (junta os blocos).
          <motion.span
            key={i}
            className="absolute inset-0 block"
            initial={{ x: "0%" }}
            animate={{ x: ["0%", "0%", ateOCentro, ateOCentro, "0%"] }}
            transition={{ ...ciclo, times: [0, JUNTA[0], JUNTA[1], 0.999, 1] }}
          >
            {/* O bloco: aparece, cresce ao se juntar, tomba e some. */}
            <motion.span
              className="absolute top-1/2 block aspect-[40/27] w-[22%] max-w-[96px] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${posicao}%` }}
              initial={{ opacity: 0, scale: 0.6, scaleY: 1 }}
              animate={{
                opacity: [0, 0, 1, 1, 1, 0, 0],
                scale: [0.6, 0.6, 1, 1, 1.25, 1.25, 0.6],
                scaleY: [1, 1, 1, 1, 1, 0.1, 1],
              }}
              transition={{
                ...ciclo,
                times: [0, aparece, aparece + 0.06, JUNTA[1], CRESCE, GIRA, 1],
              }}
            >
              {/* Bloco isométrico: topo + duas faces laterais (dá a espessura). */}
              <svg
                viewBox="0 0 40 27"
                className="size-full overflow-visible"
                stroke="#0B1D1F"
                strokeWidth={ESPESSURA_CONTORNO_CARD_01}
                strokeLinejoin="round"
              >
                {/* Face esquerda */}
                <polygon
                  points="1,11 20,20.5 20,26 1,16.5"
                  fill="rgba(255,255,255,0.28)"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Face direita */}
                <polygon
                  points="20,20.5 39,11 39,16.5 20,26"
                  fill="rgba(11,29,31,0.18)"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Topo */}
                <polygon
                  points="20,1.5 39,11 20,20.5 1,11"
                  fill="rgba(255,255,255,0.55)"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </motion.span>
          </motion.span>
        );
      })}

      {/* Monitor 16:9: surge girando a partir do bloco único. */}
      <motion.span
        className="absolute left-1/2 top-0 block h-full aspect-[160/108] -translate-x-1/2"
        initial={{ opacity: 0, rotateX: 90, scale: 0.9 }}
        animate={{
          opacity: [0, 0, 1, 1, 0],
          rotateX: [90, 90, 0, 0, 0],
          scale: [0.9, 0.9, 1, 1, 0.95],
        }}
        transition={{
          ...ciclo,
          times: [0, MONITOR[0], MONITOR[1], SOME, 1],
        }}
      >
        <svg
          viewBox="0 0 160 108"
          className="size-full overflow-visible"
          stroke="#0B1D1F"
          strokeWidth={ESPESSURA_CONTORNO_CARD_01}
          strokeLinejoin="round"
        >
          {/* Tela 16:9 */}
          <rect
            x="1"
            y="1"
            width="158"
            height="88.9"
            rx="6"
            fill="rgba(255,255,255,0.55)"
            vectorEffect="non-scaling-stroke"
          />
          {/* Área de exibição com os módulos reunidos */}
          <rect
            x="8"
            y="8"
            width="144"
            height="74.9"
            rx="3"
            fill="rgba(11,29,31,0.16)"
            vectorEffect="non-scaling-stroke"
          />
          {[
            [16, 16],
            [84, 16],
            [16, 48],
            [84, 48],
          ].map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="60"
              height="27"
              rx="3"
              fill="rgba(255,255,255,0.5)"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {/* Pé do monitor */}
          <rect
            x="72"
            y="89.9"
            width="16"
            height="10"
            fill="rgba(255,255,255,0.28)"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="50"
            y="99.9"
            width="60"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.55)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.span>
    </span>
  );
}

// Card 02 — "automação": o documento (public/file-check.svg) se desenha.
// 1º as linhas, 2º o preenchimento, 3º o símbolo de check. Depois recomeça.
// O desenho fica dentro de um quadro de 20 × 20, como no arquivo original.
const DOC_CORPO =
  "M12.4997 1.66699H4.99967C4.55765 1.66699 4.13372 1.84259 3.82116 2.15515C3.5086 2.46771 3.33301 2.89163 3.33301 3.33366V16.667C3.33301 17.109 3.5086 17.5329 3.82116 17.8455C4.13372 18.1581 4.55765 18.3337 4.99967 18.3337H14.9997C15.4417 18.3337 15.8656 18.1581 16.1782 17.8455C16.4907 17.5329 16.6663 17.109 16.6663 16.667V5.83366L12.4997 1.66699Z";
const DOC_DOBRA =
  "M11.6663 1.66699V5.00033C11.6663 5.44235 11.8419 5.86628 12.1545 6.17884C12.4671 6.4914 12.891 6.66699 13.333 6.66699H16.6663";
const DOC_CHECK = "M7.49967 12.5003L9.16634 14.167L12.4997 10.8337";

function CenaDocumento() {
  // Um único "relógio" de 0 a 1 que se repete: todas as etapas seguem ele,
  // assim linhas, preenchimento e check nunca saem de sincronia.
  const tempo = useMotionValue(0);
  useEffect(() => {
    const relogio = animate(tempo, 1, {
      duration: DURACAO_CICLO_CARD_02,
      ease: "linear",
      repeat: Infinity,
    });
    return () => relogio.stop();
  }, [tempo]);

  // Momentos do ciclo (0 = começo, 1 = fim).
  const LINHAS = [0.03, 0.33]; // contorno do documento se desenhando
  const DOBRA = [0.25, 0.4]; // canto dobrado
  const PREENCHE = [0.4, 0.55]; // cor entra no documento
  const CHECK = [0.58, 0.7]; // símbolo de check se desenha
  const SOME = [0.88, 0.97]; // tudo some antes de recomeçar

  const suave = { ease: easeInOut };
  const linhas = useTransform(tempo, LINHAS, [0, 1], suave);
  const dobra = useTransform(tempo, DOBRA, [0, 1], suave);
  const preenche = useTransform(tempo, PREENCHE, [0, 1], suave);
  const check = useTransform(tempo, CHECK, [0, 1], suave);
  const visivel = useTransform(tempo, SOME, [1, 0], suave);

  // O quadro de 20 unidades vira cerca de 70px na tela: converte px em unidades.
  const linha = ESPESSURA_LINHA_CARD_02 * (20 / 70);
  const linhaCheck = ESPESSURA_CHECK_CARD_02 * (20 / 70);

  return (
    <span
      aria-hidden="true"
      className="flex h-16 w-full justify-center sm:h-[72px]"
    >
      <motion.svg
        viewBox="0 0 20 20"
        className="h-full w-auto overflow-visible"
        fill="none"
        stroke="rgba(11,29,31,0.35)"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: visivel }}
      >
        {/* Preenchimento (entra depois das linhas) */}
        <motion.path
          d={DOC_CORPO}
          fill="rgba(255,255,255,0.28)"
          stroke="none"
          style={{ opacity: preenche }}
        />
        <motion.path
          d={`${DOC_DOBRA}L11.6663 1.66699Z`}
          fill="rgba(255,255,255,0.55)"
          stroke="none"
          style={{ opacity: preenche }}
        />

        {/* Linhas (se desenham primeiro) */}
        <motion.path
          d={DOC_CORPO}
          strokeWidth={linha}
          style={{ pathLength: linhas }}
        />
        <motion.path
          d={DOC_DOBRA}
          strokeWidth={linha}
          style={{ pathLength: dobra }}
        />

        {/* Símbolo de check (por último) */}
        <motion.path
          d={DOC_CHECK}
          stroke="#ffffff"
          strokeWidth={linhaCheck}
          style={{ pathLength: check }}
        />
      </motion.svg>
    </span>
  );
}

export default function WhyDarva() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [active, setActive] = useState(CARD_INICIAL);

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
        <div ref={ref} className="mx-auto max-w-[1126px] text-center">
          <motion.h2
            id="why-darva-title"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-primary"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0)}
          >
            {ETIQUETA}
          </motion.h2>

          <ul className="mt-6 grid auto-rows-fr gap-3 sm:grid-cols-2 sm:gap-4 lg:flex lg:h-[320px] lg:flex-row">
            {MOTIVOS.map((motivo, index) => {
              const isActive = index === active;
              const { Icone, animacao } = ICONES[motivo.icone];
              return (
                <motion.li
                  key={motivo.titulo}
                  className="min-w-0 lg:flex-1"
                  initial={hidden}
                  animate={show ? visible : hidden}
                  transition={enter(0.15 + index * INTERVALO_ENTRE_CARDS)}
                  // No desktop, o card em destaque fica mais largo.
                  style={{
                    flexGrow: isActive ? LARGURA_CARD_DESTAQUE : 1,
                    transition: reduceMotion
                      ? undefined
                      : `flex-grow ${DURACAO_EXPANSAO}s ease`,
                  }}
                  onMouseEnter={() => setActive(index)}
                >
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    aria-expanded={isActive}
                    className={[
                      "relative flex size-full cursor-pointer flex-col overflow-hidden rounded-3xl border p-6 text-left transition-colors duration-300 lg:p-7",
                      isActive
                        ? "border-primary bg-linear-to-br from-primary to-[#2f9aa6] text-[#0B1D1F] shadow-[0_18px_44px_rgba(85,197,208,0.25)]"
                        : "border-primary/50 bg-black/40 text-white hover:border-primary lg:items-center lg:justify-center lg:text-center",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute left-6 top-5 font-display text-base leading-none lg:left-7 lg:top-6",
                        isActive ? "text-[#0B1D1F]/55" : "text-white/35",
                      ].join(" ")}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {isActive && !reduceMotion ? (
                      <span className="mt-7 block w-full lg:mt-10">
                        {motivo.icone === "plataforma" ? (
                          <CenaCentralizar />
                        ) : motivo.icone === "automacao" ? (
                          <CenaDocumento />
                        ) : motivo.icone === "tempoReal" ? (
                          <CenaGrafico />
                        ) : (
                          <CenaGauge />
                        )}
                      </span>
                    ) : (
                      <motion.span
                        aria-hidden="true"
                        className={[
                          "mt-7 inline-flex",
                          isActive ? "lg:mt-10" : "lg:mt-0",
                          isActive ? "text-[#0B1D1F]" : "text-primary",
                        ].join(" ")}
                        animate={
                          isActive && !reduceMotion
                            ? animacao
                            : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                        }
                      >
                        <Icone size={34} strokeWidth={1.6} />
                      </motion.span>
                    )}

                    <span
                      className={[
                        "mt-4 block font-display leading-tight",
                        isActive
                          ? "text-xl lg:mt-auto lg:text-[22px]"
                          : "text-[24px] text-left",
                      ].join(" ")}
                    >
                      {motivo.titulo}
                    </span>

                    {/* Subtítulo: sempre visível no celular; no desktop só no card em destaque. */}
                    <span
                      className={[
                        "mt-2 block text-sm leading-relaxed",
                        isActive
                          ? "text-[#0B1D1F]/80"
                          : "text-white/65 lg:hidden",
                      ].join(" ")}
                    >
                      {motivo.subtitulo}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <motion.div
            className="mt-10"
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
