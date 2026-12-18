"use client";

import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  ImageIcon,
  ReceiptText,
  Smartphone,
  Landmark,
  ShieldCheck,
  Truck,
  UserPlus,
  Wallet,
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type ComponentType } from "react";

// ============================================================================
//  TEXTOS E IMAGENS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Why DARVA?";
const TITULO = "Built to move your business forward";
const DESCRICAO =
  "Discover how DARVA brings your whole logistics operation together, so your team spends less time on admin and more time growing the business.";
const BOTAO = "Book a Free Demo";

// Cada card:
// - "titulo" e "descricao": textos do card.
// - "icone": um dos ícones da lista ICONES, mais abaixo.
// - "imagem": a tela mostrada no card em destaque.
//     • Telas da seção Solutions: caminho completo, ex. "/web/Fleet.png".
//     • Telas novas: salve o arquivo em public/why-darva/ e escreva só o nome,
//       sem extensão, ex. "/why-darva/compliance" (aceita .png, .jpg, .webp).
//       Enquanto o arquivo não existir, o card mostra um espaço reservado.
// - "zoom": o "passeio" da câmera pela tela. "de" e "para" são pontos da tela
//   em % (0 = esquerda/topo, 100 = direita/base). A imagem vai e volta
//   devagar entre esses dois pontos.
const CARDS = [
  {
    icone: "reducao",
    titulo: "Up to 80% of human resources reduction",
    descricao:
      "Less manual admin, fewer spreadsheets and leaner back-office teams as your business grows.",
    imagem: "/why-darva/reduction",
    zoom: { de: [20, 25], para: [70, 65] },
  },
  {
    icone: "onboarding",
    titulo: "Onboarding",
    descricao:
      "Recruit, check and onboard contractors digitally, from application to first day.",
    imagem: "/web/Recruitment.png",
    zoom: { de: [22, 18], para: [72, 55] },
  },
  {
    icone: "operations",
    titulo: "Operations",
    descricao:
      "Plan rotas, manage availability and keep every route covered in real time.",
    imagem: "/web/Schedule.png",
    zoom: { de: [18, 40], para: [72, 35] },
  },
  {
    icone: "compliance",
    titulo: "Compliance",
    descricao:
      "Track documents, licences and right-to-work checks with automatic expiry alerts.",
    imagem: "/web/Compliance.png",
    zoom: { de: [15, 25], para: [70, 28] },
  },
  {
    icone: "finance",
    titulo: "Finance",
    descricao:
      "Manage invoices, deductions and disputes, and keep every pay run under control.",
    imagem: "/web/Finance.png",
    zoom: { de: [18, 40], para: [62, 80] },
  },
  {
    icone: "payments",
    titulo: "Payments",
    descricao:
      "Pay contractors on time, with clear statements, wallets and a full payment history.",
    imagem: "/web/Payment.png",
    zoom: { de: [20, 28], para: [72, 28] },
  },
  {
    icone: "training",
    titulo: "Training",
    descricao:
      "Assign courses and assessments and follow every contractor's progress in one place.",
    imagem: "/web/Training.png",
    zoom: { de: [25, 45], para: [75, 45] },
  },
  {
    icone: "fleet",
    titulo: "Fleet management",
    descricao:
      "Manage vehicles, inspections, damage reports and maintenance across your whole fleet.",
    imagem: "/web/Fleet.png",
    zoom: { de: [30, 30], para: [55, 75] },
  },
  // --- Cards do app (telas do celular, da seção do App) ---
  // "celular: true" mostra a tela do app inteira na largura e passeia de
  // cima para baixo, como se alguém rolasse a tela do app.
  {
    icone: "appHome",
    titulo: "Keep your Team Member Updated",
    descricao:
      "Schedules, tasks and important updates go straight to every team member's phone.",
    imagem: "/mobile/png/Home.png",
    celular: true,
    zoom: { de: [50, 8], para: [50, 92] },
  },
  {
    icone: "appInvoice",
    titulo: "Weekly Payments",
    descricao:
      "Contractors check their weekly invoices and payments in the app, and raise disputes in a tap.",
    imagem: "/mobile/png/Invoice.png",
    celular: true,
    zoom: { de: [50, 8], para: [50, 92] },
  },
  {
    icone: "appInspection",
    titulo: "Inspection on mobile app",
    descricao:
      "Drivers complete vehicle inspections from their phone, with checklists and photos.",
    imagem: "/mobile/png/Inspection.png",
    celular: true,
    zoom: { de: [50, 8], para: [50, 92] },
  },
] as const;

// ============================================================================
//  AJUSTES — mude só os números abaixo.
// ============================================================================

const COR_FUNDO = "#0B1D1F";
const CARD_INICIAL = 2; // card que começa em destaque (0 = o primeiro, 2 = o terceiro)
const LARGURA_CARD_DESTAQUE = 560; // largura do card em destaque no desktop (px)
const LARGURA_CARD_FECHADO = 220; // largura dos outros cards no desktop (px)
const ALTURA_CARDS = 460; // altura do card em destaque no desktop (px)
const ALTURA_CARD_FECHADO = 320; // altura dos outros cards no desktop (px)
const DURACAO_EXPANSAO = 0.45; // tempo do card abrindo/fechando (segundos)
const AUMENTO_DA_TELA = 2.1; // quanto a tela aparece ampliada (2 = o dobro)
const AUMENTO_CELULAR = 0.62; // tamanho da tela do app no card (1 = largura toda do card)
const DURACAO_PASSEIO = 11; // segundos para ir de um ponto ao outro da tela
const DURACAO_ENTRADA = 0.6; // tempo dos elementos aparecendo ao rolar a página

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

// Ícone "gauge" (public/gauge.svg) desenhado no código, para herdar a cor.
function IconeGauge({
  size = 24,
  strokeWidth = 1.5,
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

// Ícone de inspeção da seção do App (public/icons/Inspection.svg), pintado na
// cor do texto.
function IconeInspecao({ size = 24 }: { size?: number; strokeWidth?: number }) {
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

const ICONES: Record<
  (typeof CARDS)[number]["icone"],
  ComponentType<{ size?: number; strokeWidth?: number }>
> = {
  reducao: IconeGauge,
  onboarding: UserPlus,
  operations: CalendarClock,
  compliance: ShieldCheck,
  finance: Landmark,
  payments: Wallet,
  training: GraduationCap,
  fleet: Truck,
  appHome: Smartphone,
  appInvoice: ReceiptText,
  appInspection: IconeInspecao,
};

// Telas do computador (2252 × 1300) e do celular (609 × 1237), e a moldura
// onde aparecem (16 : 10).
const TELA_COMPUTADOR = {
  largura: 2252,
  altura: 1300,
  aumento: AUMENTO_DA_TELA,
};
const TELA_CELULAR = { largura: 609, altura: 1237, aumento: AUMENTO_CELULAR };
const PROPORCAO_MOLDURA = 16 / 10;

// Converte um ponto da tela (em %) no deslocamento da imagem ampliada,
// sem deixar aparecer borda vazia (se a imagem for menor que a moldura,
// ela fica centralizada).
function deslocamento(
  [px, py]: readonly [number, number],
  tela: typeof TELA_COMPUTADOR,
) {
  const z = tela.aumento;
  const visivelX = 1 / z; // parte da largura da imagem que cabe na moldura
  const visivelY = tela.largura / tela.altura / (z * PROPORCAO_MOLDURA);
  const limitar = (v: number, max: number) =>
    max < 0 ? -max / 2 : Math.min(0, Math.max(-max, v));
  return {
    x: `${(limitar(-(px / 100 - visivelX / 2), 1 - visivelX) * 100).toFixed(2)}%`,
    y: `${(limitar(-(py / 100 - visivelY / 2), 1 - visivelY) * 100).toFixed(2)}%`,
  };
}

// Resolve o caminho da imagem: "/why-darva/nome" procura o arquivo na pasta.
function resolverImagem(imagem: string, arquivos: string[]) {
  if (!imagem.startsWith("/why-darva/")) return imagem;
  const nome = imagem.slice("/why-darva/".length).toLowerCase();
  const arquivo = arquivos.find(
    (a) => a.toLowerCase().replace(/\.(png|jpe?g|webp|avif)$/, "") === nome,
  );
  return arquivo ? `/why-darva/${arquivo}` : null;
}

// A tela "parada", ampliada, passeando devagar entre dois pontos.
function TelaComZoom({
  src,
  alt,
  zoom,
  ativo,
  celular = false,
}: {
  src: string | null;
  alt: string;
  zoom: { de: readonly [number, number]; para: readonly [number, number] };
  ativo: boolean;
  celular?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const tela = celular ? TELA_CELULAR : TELA_COMPUTADOR;
  const de = deslocamento(zoom.de, tela);
  const para = deslocamento(zoom.para, tela);
  const passeando = ativo && !reduceMotion;

  return (
    <span
      className={`relative block aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(11,29,31,0.25)] ${
        celular ? "bg-[#eef6f7]" : "bg-white"
      }`}
    >
      {src ? (
        <motion.span
          className="absolute left-0 top-0 block"
          style={{ width: `${tela.aumento * 100}%` }}
          initial={de}
          animate={passeando ? { x: [de.x, para.x], y: [de.y, para.y] } : de}
          transition={
            passeando
              ? {
                  duration: DURACAO_PASSEIO,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 0.5,
                }
              : { duration: 0.4 }
          }
        >
          <Image
            src={src}
            alt={alt}
            width={tela.largura}
            height={tela.altura}
            sizes={celular ? "600px" : "1200px"}
            className="block h-auto w-full max-w-none"
          />
        </motion.span>
      ) : (
        // Espaço reservado até a imagem ser adicionada em public/why-darva/
        <span className="grid size-full place-items-center bg-[#eef6f7] text-[#0B1D1F]/30">
          <ImageIcon size={40} strokeWidth={1.4} aria-hidden="true" />
        </span>
      )}
    </span>
  );
}

export default function WhyDarva({
  arquivosImagens = [],
}: {
  // Arquivos que existem em public/why-darva/ (lidos pela página).
  arquivosImagens?: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trilhoRef = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [active, setActive] = useState(CARD_INICIAL);

  // Hover no desktop sem a tela "andar":
  // 1. O card que abre fica parado embaixo do mouse (o carrossel compensa
  //    a mudança de largura dos outros cards enquanto a animação acontece).
  // 2. Depois que um card abre, outro só abre quando o mouse se mexer de
  //    verdade — evita a reação em cadeia de cards abrindo sozinhos.
  const mouseParado = useRef<{ x: number; y: number } | null>(null);
  const abrirNoHover = (index: number, card: HTMLElement) => {
    if (index === active) return;
    const trilho = trilhoRef.current;
    const antes = card.getBoundingClientRect().left;
    setActive(index);
    if (!trilho) return;
    const duracao = (reduceMotion ? 0 : DURACAO_EXPANSAO * 1000) + 80;
    let inicio = 0;
    const compensar = (agora: number) => {
      if (!inicio) inicio = agora;
      trilho.scrollLeft += card.getBoundingClientRect().left - antes;
      if (agora - inicio < duracao) requestAnimationFrame(compensar);
    };
    requestAnimationFrame(compensar);
  };

  const show = inView || !!reduceMotion;
  const enter = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_ENTRADA,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });
  const hidden = { opacity: 0, y: 16 };
  const visible = { opacity: 1, y: 0 };

  // Setas: destacam o card anterior/seguinte e rolam o carrossel até ele.
  const irPara = (index: number) => {
    const novo = (index + CARDS.length) % CARDS.length;
    setActive(novo);
    // Espera o card abrir antes de centralizar.
    window.setTimeout(
      () => {
        const trilho = trilhoRef.current;
        const card = trilho?.children[novo] as HTMLElement | undefined;
        if (!trilho || !card) return;
        trilho.scrollTo({
          left: card.offsetLeft - (trilho.clientWidth - card.offsetWidth) / 2,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      },
      reduceMotion ? 0 : DURACAO_EXPANSAO * 1000,
    );
  };

  return (
    <section
      // id "contact": âncora dos links "Contact Us", "See Plans" e "/#contact"
      id="contact"
      aria-labelledby="why-darva-title"
      className="overflow-hidden py-20 [overflow-anchor:none] sm:py-28"
      style={{ backgroundColor: COR_FUNDO }}
    >
      <Container>
        <div ref={ref} className="mx-auto max-w-[1126px]">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_auto]">
            {/* Cabeçalho (mesmo padrão das outras seções) */}
            <motion.header
              initial={hidden}
              animate={show ? visible : hidden}
              transition={enter(0)}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                {ETIQUETA}
              </p>
              <h2
                id="why-darva-title"
                className="mt-1 max-w-[920px] font-display text-3xl font-normal leading-[1.15] text-white sm:text-[40px]"
              >
                {TITULO}
              </h2>
              <p className="mt-3 max-w-[720px] text-base leading-relaxed text-white/75 sm:text-lg">
                {DESCRICAO}
              </p>
            </motion.header>

            {/* Carrossel horizontal: arraste, use o trackpad ou as setas. */}
            <motion.div
              className="lg:col-span-2"
              initial={hidden}
              animate={show ? visible : hidden}
              transition={enter(0.15)}
            >
              <ul
                ref={trilhoRef}
                // Guarda onde o mouse estava quando um card abriu; libera o
                // próximo hover só depois que o mouse andar alguns pixels.
                onPointerMove={(e) => {
                  const p = mouseParado.current;
                  if (
                    p &&
                    Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y) > 12
                  ) {
                    mouseParado.current = null;
                  }
                }}
                aria-label="Why DARVA"
                // Altura travada no desktop: enquanto um card fecha e outro abre,
                // a seção não encolhe — assim a página não "pula".
                style={{ ["--why-altura-max" as string]: `${ALTURA_CARDS}px` }}
                className="relative -mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto [overflow-anchor:none] lg:min-h-[calc(var(--why-altura-max)+0.5rem)] lg:snap-none lg:items-end px-6 pb-2 lg:mx-[calc(50%-50vw)] lg:px-[calc(50vw-50%)] lg:scroll-px-[calc(50vw-50%)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {CARDS.map((card, index) => {
                  const isActive = index === active;
                  const Icone = ICONES[card.icone];
                  return (
                    <li
                      key={card.titulo}
                      className="shrink-0 snap-center max-lg:w-[85%] max-lg:max-w-[420px] lg:h-(--why-altura) lg:w-(--why-largura) lg:[transition:width_var(--why-tempo)_ease,height_var(--why-tempo)_ease]"
                      style={{
                        // Só no desktop: o card em destaque fica mais largo.
                        ["--why-largura" as string]: `${
                          isActive
                            ? LARGURA_CARD_DESTAQUE
                            : LARGURA_CARD_FECHADO
                        }px`,
                        ["--why-altura" as string]: `${
                          isActive ? ALTURA_CARDS : ALTURA_CARD_FECHADO
                        }px`,
                        ["--why-tempo" as string]: reduceMotion
                          ? "0s"
                          : `${DURACAO_EXPANSAO}s`,
                      }}
                      onMouseEnter={(e) => {
                        if (mouseParado.current) return;
                        mouseParado.current = { x: e.clientX, y: e.clientY };
                        abrirNoHover(index, e.currentTarget);
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        aria-expanded={isActive}
                        className={[
                          "flex size-full cursor-pointer flex-col overflow-hidden rounded-[28px] border p-5 text-left transition-colors duration-300",
                          // Celular/tablet: todos os cards mostram tela e texto.
                          "max-lg:border-primary/50 max-lg:bg-black/40 max-lg:text-white",
                          isActive
                            ? "lg:border-primary lg:bg-linear-to-b lg:from-primary lg:to-[#2f9aa6] lg:text-[#0B1D1F] lg:shadow-[0_18px_44px_rgba(85,197,208,0.25)]"
                            : "lg:items-center lg:justify-center lg:border-primary/50 lg:bg-black/40 lg:text-center lg:text-white lg:hover:border-primary",
                        ].join(" ")}
                      >
                        {/* Tela (no desktop, só no card em destaque) */}
                        <span
                          className={
                            isActive ? "block w-full" : "block w-full lg:hidden"
                          }
                        >
                          <TelaComZoom
                            src={resolverImagem(card.imagem, arquivosImagens)}
                            alt={`DARVA ${card.titulo} screen`}
                            zoom={card.zoom}
                            ativo={isActive}
                            celular={"celular" in card}
                          />
                        </span>

                        {/* Ícone (no desktop, só nos cards fechados) */}
                        <span
                          aria-hidden="true"
                          className={
                            isActive
                              ? "hidden"
                              : "hidden text-primary lg:inline-flex"
                          }
                        >
                          <Icone size={32} strokeWidth={1.6} />
                        </span>

                        <span
                          className={[
                            "mt-4 block font-display leading-tight",
                            isActive
                              ? "text-xl lg:mt-auto lg:text-[24px]"
                              : "text-xl lg:text-[20px]",
                          ].join(" ")}
                        >
                          {card.titulo}
                        </span>

                        {/* Descrição: sempre no celular; no desktop só no card em destaque. */}
                        <span
                          className={[
                            "mt-2 block text-sm leading-relaxed sm:text-[15px] max-lg:text-white/70",
                            isActive ? "lg:text-[#0B1D1F]/80" : "lg:hidden",
                          ].join(" ")}
                        >
                          {card.descricao}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Setas do carrossel */}
              <div className="mt-6 flex justify-center gap-3 lg:justify-end">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => irPara(active - 1)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary hover:text-[#0B1D1F]"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => irPara(active + 1)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary hover:text-[#0B1D1F]"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <motion.div
              className="mt-10 text-center lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-start"
              initial={hidden}
              animate={show ? visible : hidden}
              transition={enter(0.3)}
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
        </div>
      </Container>
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}
