"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import HomeImage from "../../../public/mobile/png/Home.png";

// ============================================================================
//  AJUSTES — edite os textos entre aspas e os links das lojas.
// ============================================================================

const ETIQUETA = "The DARVA app";
const TITULO_LINHA_1 = "Your whole workday,"; // em branco
const TITULO_LINHA_2 = "in your pocket."; // na cor primária
const DESCRICAO =
  "Check your schedule, complete vehicle inspections, view invoices and sign documents, wherever the road takes you.";
const OBSERVACOES = ["iPhone and Android", "Requires a DARVA account"];
const LINK_WEB = { texto: "Looking for the web platform?", href: "/solutions" };

// Troque pelos links reais quando o app estiver publicado nas lojas.
const LINK_APP_STORE = "/#contact";
const LINK_GOOGLE_PLAY = "/#contact";

// ============================================================================

const LOJAS = [
  {
    nome: "Download on the App Store",
    href: LINK_APP_STORE,
    src: "/apple%20btn.svg",
    width: 120,
  },
  {
    nome: "Get it on Google Play",
    href: LINK_GOOGLE_PLAY,
    src: "/google%20btn.svg",
    width: 136,
  },
];

export default function MobileHero() {
  const reduceMotion = useReducedMotion();
  const entrada = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#0B1D1F] text-white lg:flex lg:min-h-svh lg:items-center">
    

      <div className="mx-auto grid w-full max-w-[1126px] items-center gap-12 px-6 pt-32 pb-16 sm:pt-40 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:pt-28 lg:pb-12">
        <motion.div {...entrada(0)} className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            {ETIQUETA}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,8.5vw,4rem)] font-normal leading-[1.08] lg:text-[clamp(3rem,4.6vw,3.875rem)]">
            {TITULO_LINHA_1}
            <span className="block text-primary">{TITULO_LINHA_2}</span>
          </h1>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-white/80 sm:text-lg">
            {DESCRICAO}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {LOJAS.map(({ nome, href, src, width }) => (
              <a
                key={nome}
                href={href}
                aria-label={nome}
                className="ui-button inline-flex rounded-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Image
                  src={src}
                  alt=""
                  width={width}
                  height={40}
                  unoptimized
                  className="!h-11 w-auto sm:!h-[52px]"
                />
              </a>
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-1 max-sm:flex-col text-sm font-medium text-white/70">
            {OBSERVACOES.map((texto, index) => (
              <li key={texto} className="flex gap-3">
                {index > 0 && (
                  <span aria-hidden="true" className="max-sm:hidden">
                    ·
                  </span>
                )}
                {texto}
              </li>
            ))}
          </ul>
          <a
            href={LINK_WEB.href}
            className="ui-button mt-2 inline-flex min-h-8 items-center text-sm font-semibold text-white underline decoration-1 underline-offset-4 transition-colors hover:text-primary"
          >
            {LINK_WEB.texto}
          </a>
        </motion.div>

        <motion.div {...entrada(0.25)} className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
          />
          <Image
            src={HomeImage}
            alt="DARVA app home screen"
            priority
            quality={90}
            sizes="360px"
            className="relative w-[260px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] sm:w-[300px] lg:w-[min(340px,calc((100svh-160px)*0.4923))]"
          />
        </motion.div>
      </div>
    </section>
  );
}
