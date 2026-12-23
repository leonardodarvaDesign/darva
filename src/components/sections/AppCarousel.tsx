"use client";

import { TELAS_CONTRACTORS } from "@/src/components/sections/ForContractors";
import { TELAS_MANAGERS } from "@/src/components/sections/ForManagers";
import Reveal from "@/src/components/ui/Reveal";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type WheelEvent } from "react";

// ============================================================================
//  AJUSTES — mude só os números e textos abaixo.
//  As telas vêm das seções ForContractors.tsx e ForManagers.tsx: o que for
//  adicionado ou removido lá muda aqui também.
// ============================================================================

const ETIQUETA_CONTRACTORS = "For contractors";
const ETIQUETA_MANAGERS = "For managers";
const TEMPO_POR_TELA = 3.5; // segundos em cada tela antes de passar para a próxima
const DURACAO_TROCA = 0.55; // tempo do carrossel andando uma tela (segundos)
const ALTURA_CENTRO = 560; // altura do celular do centro no desktop (px)
const ALTURA_CENTRO_CELULAR = 460; // altura do celular do centro em telas pequenas (px)
const TAMANHO_LADOS = 0.76; // tamanho dos celulares dos lados (0.76 = 76% do centro)
const OPACIDADE_LADOS = 0.45; // quão visíveis ficam os celulares dos lados
const ESPACO_DESKTOP = 48; // espaço entre os celulares no desktop (px)
const ESPACO_CELULAR = 24; // espaço entre os celulares em telas pequenas (px)

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

const PROPORCAO = 430 / 873;
const LADO = 6; // celulares desenhados de cada lado do centro

// Mistura as duas listas por igual (com 10 e 5 telas: 2 de contractors, 1 de
// managers, e assim por diante).
const TELAS = [
  ...TELAS_CONTRACTORS.map((tela, i) => ({
    ...tela,
    etiqueta: ETIQUETA_CONTRACTORS,
    ordem: (i + 0.5) / TELAS_CONTRACTORS.length,
  })),
  ...TELAS_MANAGERS.map((tela, i) => ({
    ...tela,
    etiqueta: ETIQUETA_MANAGERS,
    ordem: (i + 0.9) / TELAS_MANAGERS.length,
  })),
].sort((a, b) => a.ordem - b.ordem);

const ESTILO_BOTAO =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-[#0B1D1F]/25 text-[#0B1D1F] transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D1F]";

export default function AppCarousel() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();

  // Carrossel infinito: "posicao" só cresce ou diminui (nunca volta ao
  // começo), e cada tela mostrada é TELAS[posicao + distância, dando a volta].
  const [posicao, setPosicao] = useState(0);
  const total = TELAS.length;
  const indice = (v: number) => ((v % total) + total) % total;
  const andar = (passos: number) => setPosicao((p) => p + passos);

  const [pausado, setPausado] = useState(false); // mouse em cima
  const [tocando, setTocando] = useState(true); // botão play/pause

  const [medidas, setMedidas] = useState({
    altura: ALTURA_CENTRO,
    espaco: ESPACO_DESKTOP,
  });
  useEffect(() => {
    const medir = () => {
      const desktop = window.innerWidth >= 1024;
      setMedidas({
        // Em telas baixas o celular diminui para caber com a legenda.
        altura: desktop
          ? Math.round(
              Math.min(ALTURA_CENTRO, Math.max(420, window.innerHeight * 0.62)),
            )
          : ALTURA_CENTRO_CELULAR,
        espaco: desktop ? ESPACO_DESKTOP : ESPACO_CELULAR,
      });
    };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  const larguraCentro = medidas.altura * PROPORCAO;
  const larguraLado = larguraCentro * TAMANHO_LADOS;
  // Distância do meio do carrossel até o meio do celular "d" posições ao lado.
  const deslocamento = (d: number) =>
    d === 0
      ? 0
      : Math.sign(d) *
        (larguraCentro / 2 +
          medidas.espaco +
          (Math.abs(d) - 1) * (larguraLado + medidas.espaco) +
          larguraLado / 2);

  useEffect(() => {
    if (!inView || pausado || !tocando || reduceMotion) return;
    const timer = window.setTimeout(
      () => setPosicao((p) => p + 1),
      TEMPO_POR_TELA * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [posicao, inView, pausado, tocando, reduceMotion]);

  // Arrastar (dedo ou mouse) e rolar para o lado no trackpad.
  const arraste = useRef<{ x: number; arrastou: boolean } | null>(null);
  const rodinha = useRef({ soma: 0, ultimo: 0 });
  const aoRolar = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const r = rodinha.current;
    if (e.timeStamp - r.ultimo < 450) return; // uma tela por gesto
    r.soma += e.deltaX;
    if (Math.abs(r.soma) > 40) {
      andar(r.soma > 0 ? 1 : -1);
      r.soma = 0;
      r.ultimo = e.timeStamp;
    }
  };

  const atual = TELAS[indice(posicao)];
  const visiveis = Array.from(
    { length: LADO * 2 + 1 },
    (_, i) => posicao - LADO + i,
  );

  return (
    <section
      ref={ref}
      aria-label="DARVA app screens"
      className="overflow-hidden bg-white py-14 [overflow-anchor:none] sm:py-20"
    >
      <Reveal>
        <ul
          aria-label="App screens for contractors and managers"
          onWheel={aoRolar}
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
          className="relative grid touch-pan-y select-none overflow-hidden pb-10 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          style={{ height: medidas.altura + 40 }}
        >
          {visiveis.map((v) => {
            const d = v - posicao;
            const ativo = d === 0;
            const naPonta = Math.abs(d) >= LADO;
            const tela = TELAS[indice(v)];
            return (
              <motion.li
                key={v}
                aria-hidden={naPonta || undefined}
                className="col-start-1 row-start-1 self-center justify-self-center"
                initial={false}
                animate={{
                  x: deslocamento(d),
                  width: ativo ? larguraCentro : larguraLado,
                  opacity: ativo ? 1 : OPACIDADE_LADOS,
                }}
                whileHover={ativo ? undefined : { opacity: 0.85 }}
                transition={{
                  duration: reduceMotion ? 0 : DURACAO_TROCA,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <button
                  type="button"
                  tabIndex={naPonta ? -1 : undefined}
                  aria-label={`${tela.title} screen`}
                  aria-current={ativo || undefined}
                  onClick={() => {
                    // Depois de arrastar, o "clique" não conta.
                    if (arraste.current?.arrastou) return;
                    if (!ativo) andar(d);
                  }}
                  className="block w-full cursor-pointer rounded-[36px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <Image
                    src={tela.image}
                    alt=""
                    draggable={false}
                    quality={90}
                    sizes="280px"
                    className="block aspect-[430/873] !h-auto w-full object-contain drop-shadow-[0_14px_18px_rgba(16,42,43,0.18)]"
                  />
                </button>
              </motion.li>
            );
          })}
        </ul>

        {/* Legenda da tela do centro */}
        <div className="grid px-6 text-center">
          <AnimatePresence initial={false}>
            <motion.div
              key={posicao}
              className="col-start-1 row-start-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
                {atual.etiqueta}
              </p>
              <p className="mt-1 font-display text-2xl leading-tight text-[#0B1D1F]">
                {atual.title}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => andar(-1)}
            className={ESTILO_BOTAO}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={tocando ? "Pause" : "Play"}
            onClick={() => setTocando((t) => !t)}
            className={ESTILO_BOTAO}
          >
            {tocando ? (
              <Pause size={18} aria-hidden="true" />
            ) : (
              <Play size={18} aria-hidden="true" className="translate-x-px" />
            )}
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => andar(1)}
            className={ESTILO_BOTAO}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
