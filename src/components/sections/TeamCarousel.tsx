"use client";

import { ImageIcon } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ============================================================================
//  AJUSTES — mude só os números abaixo.
//  Os nomes, cargos e fotos ficam em AboutPeople.tsx (lista EQUIPE).
//  Carrossel infinito das fotos do time, sem botões: anda sozinho, para com o
//  mouse em cima e aceita arrastar ou clicar nas fotos dos lados.
// ============================================================================

const TEMPO_POR_FOTO = 3.5; // segundos em cada foto
const DURACAO_TROCA = 0.55; // tempo do carrossel andando uma foto (segundos)
const PROPORCAO = 4 / 5; // formato das fotos: 4 / 5 = na vertical, 1 = quadrada, 3 / 2 = na horizontal
const LARGURA_CENTRO = 420; // largura da foto do centro no desktop (px)
const LARGURA_CENTRO_CELULAR = 0.78; // em telas pequenas (0.78 = 78% da tela)
const TAMANHO_LADOS = 0.76; // tamanho das fotos dos lados (0.76 = 76% do centro)
const OPACIDADE_LADOS = 0.45; // quão visíveis ficam as fotos dos lados
const ESPACO = 24; // espaço entre as fotos (px)
const FOCO_DA_FOTO = "50% 25%"; // parte da foto que nunca é cortada (25% = perto do topo, onde fica o rosto)

// ============================================================================
//  Daqui para baixo é o código do carrossel — não precisa mexer.
// ============================================================================

const LADO = 5; // fotos desenhadas de cada lado do centro

export type PessoaDaEquipe = {
  nome: string;
  cargo: string;
  foto: string | null; // null = espaço reservado
};

export default function TeamCarousel({ equipe }: { equipe: PessoaDaEquipe[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [posicao, setPosicao] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [larguraCentro, setLarguraCentro] = useState(LARGURA_CENTRO);
  const arraste = useRef<{ x: number; arrastou: boolean } | null>(null);

  const total = equipe.length;
  const indice = (v: number) => ((v % total) + total) % total;
  const andar = (passos: number) => setPosicao((p) => p + passos);

  useEffect(() => {
    const medir = () =>
      setLarguraCentro(
        Math.min(LARGURA_CENTRO, window.innerWidth * LARGURA_CENTRO_CELULAR),
      );
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  useEffect(() => {
    if (!inView || pausado || reduceMotion) return;
    const timer = window.setTimeout(
      () => setPosicao((p) => p + 1),
      TEMPO_POR_FOTO * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [posicao, inView, pausado, reduceMotion]);

  if (!total) return null;

  const larguraLado = larguraCentro * TAMANHO_LADOS;
  // Distância do meio do carrossel até o meio da foto "d" posições ao lado.
  const deslocamento = (d: number) =>
    d === 0
      ? 0
      : Math.sign(d) *
        (larguraCentro / 2 +
          ESPACO +
          (Math.abs(d) - 1) * (larguraLado + ESPACO) +
          larguraLado / 2);

  return (
    <ul
      ref={ref}
      aria-label="DARVA team photos"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPausado(true);
      }}
      onPointerLeave={() => setPausado(false)}
      onPointerDown={(e) => {
        arraste.current = { x: e.clientX, arrastou: false };
      }}
      onPointerUp={(e) => {
        const a = arraste.current;
        if (!a) return;
        const dx = e.clientX - a.x;
        if (Math.abs(dx) > 40) {
          a.arrastou = true;
          andar(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        arraste.current = null;
      }}
      className="relative grid touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      style={{ height: larguraCentro / PROPORCAO }}
    >
      {Array.from({ length: LADO * 2 + 1 }, (_, i) => {
        const d = i - LADO;
        const v = posicao + d;
        const ativo = d === 0;
        const { nome, cargo, foto } = equipe[indice(v)];
        return (
          <motion.li
            key={v}
            aria-hidden={!ativo || undefined}
            className="relative col-start-1 row-start-1 cursor-pointer self-center justify-self-center overflow-hidden rounded-3xl"
            style={{ aspectRatio: PROPORCAO }}
            initial={false}
            animate={{
              x: deslocamento(d),
              width: ativo ? larguraCentro : larguraLado,
              opacity: ativo ? 1 : OPACIDADE_LADOS,
            }}
            transition={{
              duration: reduceMotion ? 0 : DURACAO_TROCA,
              ease: [0.4, 0, 0.2, 1],
            }}
            onClick={() => {
              // Depois de arrastar, o "clique" não conta.
              if (!ativo && !arraste.current?.arrastou) andar(d);
            }}
          >
            {foto ? (
              <Image
                src={foto}
                alt="" // o nome e o cargo já estão escritos na foto
                fill
                draggable={false}
                sizes="(min-width: 540px) 420px, 78vw"
                className="object-cover"
                style={{ objectPosition: FOCO_DA_FOTO }}
              />
            ) : (
              // Espaço reservado até as fotos serem adicionadas.
              <span className="grid size-full place-content-center justify-items-center gap-3 rounded-3xl bg-white/10 text-white/70">
                <ImageIcon size={40} strokeWidth={1.4} aria-hidden="true" />
              </span>
            )}
            {/* Degradê escuro embaixo, para o texto ficar legível na foto */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0B1D1F]/95 via-[#0B1D1F]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl border border-white/20"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p
                className={`font-display leading-tight text-white ${ativo ? "text-xl sm:text-[28px]" : "text-lg sm:text-2xl"}`}
              >
                {nome}
              </p>
              <p className="mt-1 text-sm leading-snug text-white/85 sm:text-lg">
                {cargo}
              </p>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
