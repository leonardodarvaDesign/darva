"use client";

import {
  Calendar,
  ChartColumn,
  ClipboardCheck,
  Clock,
  ImageIcon,
  MessageSquareText,
  ReceiptPoundSterling,
  Star,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { ComponentType, ReactNode } from "react";

// Card da seção Why DARVA com o celular parado e legendas ao redor. Cada
// legenda aparece por vez, com uma seta até a funcionalidade na tela.

// ============================================================================
//  AJUSTES — tempos em segundos.
// ============================================================================

const INICIO = 0.9; // espera antes da primeira legenda
const TEMPO_POR_LEGENDA = 2.4; // intervalo entre uma legenda e a próxima
const TEMPO_LEITURA_FINAL = 5; // todas à mostra, antes de trocar de card
const TEMPO_MINIMO = 11.5; // nenhum card com legendas fica menos que isso no centro
const COR_SETA = "#0B1D1F";

// ============================================================================
//  LEGENDAS — na ordem em que aparecem. <b> deixa o trecho em negrito.
//
//  As posições são pontos num desenho do tamanho do card:
//  "computador" = 518 x 299 e "celular" = 266 x 240 (horizontal, vertical).
//  - caixa: canto esquerdo, meio na vertical e largura da legenda.
//  - seta: por onde a linha passa; o último ponto é a ponta da seta.
// ============================================================================

type Ponto = [number, number];
type Posicao = { caixa: [number, number, number]; seta: Ponto[] };
type Legenda = {
  icone: ComponentType<{ size?: number; strokeWidth?: number }>;
  corIcone?: string;
  texto: ReactNode;
  computador: Posicao;
  celular: Posicao;
};

// Ícone de inspeção da seção do App (public/icons/Inspection.svg), pintado na
// cor do texto.
export function IconeInspecao({
  size = 24,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-current"
      style={{
        width: size,
        height: size,
        maskImage: "url(/icons/Inspection.svg)",
        WebkitMaskImage: "url(/icons/Inspection.svg)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}

// Card "Keep your Team Member Updated"
const LEGENDAS_HOME: Legenda[] = [
  {
    icone: ReceiptPoundSterling,
    texto: (
      <>
        <b>Debit, Pending and Received</b> payments update
      </>
    ),
    computador: {
      caixa: [8, 44, 152],
      seta: [
        [84, 90],
        [84, 104],
        [199, 104],
      ],
    },
    celular: {
      caixa: [6, 40, 114],
      seta: [
        [126, 40],
        [136, 40],
        [136, 79],
        [157, 79],
      ],
    },
  },
  {
    icone: Star,
    corIcone: "#1f9d61",
    texto: <b>View your score</b>,
    computador: {
      caixa: [358, 88, 152],
      seta: [
        [434, 121],
        [434, 133],
        [319, 133],
      ],
    },
    celular: {
      caixa: [6, 98, 114],
      seta: [
        [126, 98],
        [141, 98],
        [141, 107],
        [157, 107],
      ],
    },
  },
  {
    icone: ClipboardCheck,
    texto: <b>Track your daily routine</b>,
    computador: {
      caixa: [8, 163, 152],
      seta: [
        [166, 163],
        [199, 163],
      ],
    },
    celular: {
      caixa: [6, 143, 114],
      seta: [
        [126, 143],
        [141, 143],
        [141, 131],
        [157, 131],
      ],
    },
  },
  {
    icone: Calendar,
    texto: <b>Set your availability for work</b>,
    computador: {
      caixa: [358, 218, 152],
      seta: [
        [352, 218],
        [315, 218],
      ],
    },
    celular: {
      caixa: [6, 200, 114],
      seta: [
        [126, 200],
        [136, 200],
        [136, 176],
        [157, 176],
      ],
    },
  },
];

// Card "Weekly Payments"
const LEGENDAS_INVOICE: Legenda[] = [
  {
    icone: MessageSquareText,
    texto: <b>Chat with your team any time</b>,
    computador: {
      caixa: [358, 39, 152],
      seta: [
        [352, 39],
        [320, 39],
      ],
    },
    celular: {
      caixa: [6, 36, 114],
      seta: [
        [126, 36],
        [136, 36],
        [136, 53],
        [245, 53],
        [245, 40],
      ],
    },
  },
  {
    icone: ChartColumn,
    texto: <b>Weekly Progress</b>,
    computador: {
      caixa: [8, 118, 152],
      seta: [
        [166, 118],
        [199, 118],
      ],
    },
    celular: {
      caixa: [6, 95, 114],
      seta: [
        [126, 95],
        [157, 95],
      ],
    },
  },
  {
    icone: Clock,
    texto: <b>Payment History</b>,
    computador: {
      caixa: [358, 236, 152],
      seta: [
        [434, 203],
        [434, 186],
        [319, 186],
      ],
    },
    celular: {
      caixa: [6, 149, 114],
      seta: [
        [126, 149],
        [157, 149],
      ],
    },
  },
];

// Card "Inspection on mobile app"
const LEGENDAS_INSPECTION: Legenda[] = [
  {
    icone: IconeInspecao,
    texto: <b>Review all vehicle sides</b>,
    computador: {
      caixa: [358, 57, 152],
      seta: [
        [352, 57],
        [320, 57],
      ],
    },
    celular: {
      caixa: [6, 47, 114],
      seta: [
        [126, 47],
        [157, 47],
      ],
    },
  },
  {
    icone: ImageIcon,
    texto: <b>Take a picture from the inspection</b>,
    computador: {
      caixa: [8, 177, 152],
      seta: [
        [166, 177],
        [199, 177],
      ],
    },
    celular: {
      caixa: [6, 141, 114],
      seta: [
        [126, 141],
        [157, 141],
      ],
    },
  },
];

// Nome usado em "legendas" nos cards da WhyDarva.tsx.
const CONJUNTOS = {
  home: LEGENDAS_HOME,
  invoice: LEGENDAS_INVOICE,
  inspection: LEGENDAS_INSPECTION,
};
export type NomeLegendas = keyof typeof CONJUNTOS;

// Quanto o card fica no centro antes de o carrossel andar (segundos).
export const duracaoLegendas = (nome: NomeLegendas) =>
  Math.max(
    TEMPO_MINIMO,
    INICIO +
      (CONJUNTOS[nome].length - 1) * TEMPO_POR_LEGENDA +
      TEMPO_LEITURA_FINAL,
  );

// ============================================================================

const DESENHO = {
  computador: {
    largura: 518,
    altura: 299,
    celularX: 188,
    celularY: 5.5,
    celularAltura: 288,
  },
  celular: {
    largura: 266,
    altura: 240,
    celularX: 148,
    celularY: 6,
    celularAltura: 228,
  },
};

export default function TelaComLegendas({
  src,
  alt,
  ativo,
  desktop,
  legendas: nome,
}: {
  src: string;
  alt: string;
  ativo: boolean;
  desktop: boolean;
  legendas: NomeLegendas;
}) {
  const legendas = CONJUNTOS[nome];
  const reduceMotion = useReducedMotion();
  const modo = desktop ? "computador" : "celular";
  const desenho = DESENHO[modo];
  const pctX = (v: number) => `${(v / desenho.largura) * 100}%`;
  const pctY = (v: number) => `${(v / desenho.altura) * 100}%`;
  const mostrar = ativo;

  // Entra no tempo certo; ao sair do centro, some rápido e junto.
  const tempo = (atraso: number, duracao: number) =>
    reduceMotion
      ? { duration: 0 }
      : mostrar
        ? { duration: duracao, delay: atraso, ease: "easeOut" as const }
        : { duration: 0.2 };

  return (
    <span
      className="relative block w-full overflow-hidden rounded-2xl bg-[#eef6f7] shadow-[0_10px_28px_rgba(11,29,31,0.25)]"
      style={{ aspectRatio: `${desenho.largura} / ${desenho.altura}` }}
    >
      {/* Celular parado */}
      <span
        className="absolute block"
        style={{
          left: pctX(desenho.celularX),
          top: pctY(desenho.celularY),
          height: pctY(desenho.celularAltura),
          aspectRatio: "609 / 1237",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="320px"
          quality={90}
          className="object-contain"
        />
      </span>

      {/* Setas */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${desenho.largura} ${desenho.altura}`}
        className="absolute inset-0 size-full"
        fill="none"
        stroke={COR_SETA}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {legendas.map((legenda, i) => {
          const { seta } = legenda[modo];
          const inicio = INICIO + i * TEMPO_POR_LEGENDA;
          const [x, y] = seta[seta.length - 1];
          // Ponta da seta virada para onde a linha chega (lado, cima ou baixo).
          const [xAntes, yAntes] = seta[seta.length - 2];
          const dx = Math.sign(xAntes - x) * 5;
          const dy = Math.sign(yAntes - y) * 5;
          const ponta =
            dx !== 0
              ? `M${x + dx} ${y - 5} L${x} ${y} L${x + dx} ${y + 5}`
              : `M${x - 5} ${y + dy} L${x} ${y} L${x + 5} ${y + dy}`;
          return (
            <g key={`${modo}-${i}`}>
              <motion.circle
                cx={seta[0][0]}
                cy={seta[0][1]}
                r={3}
                fill={COR_SETA}
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: mostrar ? 1 : 0 }}
                transition={tempo(inicio + 0.35, 0.25)}
              />
              <motion.path
                d={`M${seta.map((p) => p.join(" ")).join(" L")}`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: mostrar ? 1 : 0,
                  opacity: mostrar ? 1 : 0,
                }}
                transition={{
                  pathLength: tempo(inicio + 0.45, 0.6),
                  opacity: tempo(inicio + 0.45, 0.05),
                }}
              />
              <motion.path
                d={ponta}
                initial={{ opacity: 0 }}
                animate={{ opacity: mostrar ? 1 : 0 }}
                transition={tempo(inicio + 0.95, 0.2)}
              />
            </g>
          );
        })}
      </svg>

      {/* Legendas */}
      {legendas.map((legenda, i) => {
        const [x, y, largura] = legenda[modo].caixa;
        const Icone = legenda.icone;
        return (
          <span
            key={`${modo}-${i}`}
            className="absolute block -translate-y-1/2"
            style={{ left: pctX(x), top: pctY(y), width: pctX(largura) }}
          >
            <motion.span
              className="block rounded-lg bg-white p-2 text-left text-[11px] leading-[1.25] text-[#0B1D1F] shadow-[0_4px_14px_rgba(11,29,31,0.14)] lg:text-xs"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: mostrar ? 1 : 0, y: mostrar ? 0 : 8 }}
              transition={tempo(INICIO + i * TEMPO_POR_LEGENDA, 0.5)}
            >
              <span
                aria-hidden="true"
                className="mb-1 hidden lg:flex"
                style={{ color: legenda.corIcone }}
              >
                <Icone size={16} strokeWidth={1.8} />
              </span>
              {legenda.texto}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
