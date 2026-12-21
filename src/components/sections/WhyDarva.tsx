"use client";

import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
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
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type WheelEvent,
} from "react";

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
    imagem: "/web/dashboard.png",
    zoom: { de: [42, 34], para: [70, 65] },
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
const CARD_INICIAL = 2; // card que começa no centro (0 = o primeiro, 2 = o terceiro)
const LARGURA_CARD_DESTAQUE = 560; // largura do card em destaque no desktop (px)
const LARGURA_CARD_FECHADO = 400; // largura dos outros cards no desktop (px)
const ESPACO_ENTRE_CARDS = 24; // espaço entre os cards (px)
const LARGURA_CARD_CELULAR = 0.82; // largura do card no celular (0.82 = 82% da tela)
const ALTURA_CARDS = 460; // altura do card em destaque no desktop (px)
const ALTURA_CARD_FECHADO = 370; // altura dos outros cards no desktop (px)
const OPACIDADE_OUTROS = 0.45; // quão visíveis ficam os cards dos lados (1 = totalmente)
const TEMPO_NO_FIM = 1.2; // segundos parada embaixo da tela antes de trocar de card
const DURACAO_EXPANSAO = 0.55; // tempo do carrossel andando um card (segundos)
const AUMENTO_DA_TELA = 1; // 1 = tela inteira no card (é como a tela termina)
const AUMENTO_CELULAR = 0.28; // tamanho do celular no card (0.28 = celular inteiro na altura do card)
const ZOOM_INICIAL = 3; // zoom do começo, bem perto do topo da tela (1 = sem zoom)
const ZOOM_LEITURA = 2; // zoom da "câmera" descendo (2 = mostra metade da tela)
const PAUSA_NO_DETALHE = 0.6; // segundos parada no zoom do começo
const DURACAO_ZOOM = 1.8; // segundos recuando do zoom do começo até metade da tela
const DURACAO_PASSEIO = 5; // segundos da câmera descendo do topo até embaixo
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
// onde aparecem (mesma proporção das telas do computador).
const TELA_COMPUTADOR = {
  largura: 2252,
  altura: 1300,
  aumento: AUMENTO_DA_TELA,
};
const TELA_CELULAR = { largura: 609, altura: 1237, aumento: AUMENTO_CELULAR };
const PROPORCAO_MOLDURA = 2252 / 1300;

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

// A tela do card, com a animação de câmera (zoom e descida).
function TelaComZoom({
  src,
  alt,
  zoom,
  ativo,
  celular = false,
}: {
  src: string | null;
  alt: string;
  zoom: { de: readonly [number, number]; para?: readonly [number, number] };
  ativo: boolean;
  celular?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const tela = celular ? TELA_CELULAR : TELA_COMPUTADOR;
  // Posição da imagem na moldura (centralizada quando é menor, como o celular).
  const posicao = deslocamento([50, 50], tela);
  // A "câmera": cada etapa diz quanto a tela está ampliada e qual parte
  // aparece. Começa bem perto, no topo; recua até mostrar metade da tela;
  // depois desce até a parte de baixo.
  // No celular o aparelho fica no meio do card; no computador, a altura
  // horizontal do ponto "de" de cada card decide onde a câmera fica.
  const meioX = celular ? 0.5 : zoom.de[0] / 100;
  const posicaoX = (aumento: number) => {
    const visivel = 1 / aumento; // parte da largura que aparece
    const inicio = Math.min(Math.max(meioX - visivel / 2, 0), 1 - visivel);
    return `${(-inicio * aumento * 100).toFixed(2)}%`;
  };
  const fimY = `${(-(ZOOM_LEITURA - 1) * 100).toFixed(2)}%`;
  const comeco = { scale: ZOOM_INICIAL, x: posicaoX(ZOOM_INICIAL), y: "0%" };
  const animando = ativo && !reduceMotion;
  const duracao = DURACAO_ZOOM + DURACAO_PASSEIO;

  return (
    <span
      className={`relative block aspect-[2252/1300] w-full overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(11,29,31,0.25)] ${
        celular ? "bg-[#eef6f7]" : "bg-white"
      }`}
    >
      {src ? (
        // 1. Zoom bem perto, no topo da tela.
        // 2. Recua até mostrar metade da tela.
        // 3. Desce como uma câmera, de cima até embaixo.
        <motion.span
          className="absolute inset-0 block"
          style={{ transformOrigin: "0 0" }}
          initial={reduceMotion ? { scale: 1, x: "0%", y: "0%" } : comeco}
          animate={
            reduceMotion
              ? { scale: 1, x: "0%", y: "0%" }
              : animando
                ? {
                    scale: [ZOOM_INICIAL, ZOOM_LEITURA, ZOOM_LEITURA],
                    x: [
                      posicaoX(ZOOM_INICIAL),
                      posicaoX(ZOOM_LEITURA),
                      posicaoX(ZOOM_LEITURA),
                    ],
                    y: ["0%", "0%", fimY],
                  }
                : comeco
          }
          transition={
            animando
              ? {
                  duration: duracao,
                  times: [0, DURACAO_ZOOM / duracao, 1],
                  ease: ["easeInOut", "easeInOut"],
                  delay: PAUSA_NO_DETALHE,
                }
              : { duration: reduceMotion ? 0 : 0.6 }
          }
        >
          <span
            className="absolute left-0 top-0 block"
            style={{
              width: `${tela.aumento * 100}%`,
              transform: `translate(${posicao.x}, ${posicao.y})`,
            }}
          >
            <Image
              src={src}
              alt={alt}
              width={tela.largura}
              height={tela.altura}
              sizes={celular ? "600px" : "1200px"}
              className="block h-auto w-full max-w-none"
            />
          </span>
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

  // Carrossel infinito: "posicao" só cresce ou diminui (nunca volta ao
  // começo), e cada card mostrado é CARDS[posicao + distância, dando a volta].
  const [posicao, setPosicao] = useState(CARD_INICIAL);
  const total = CARDS.length;
  const indice = (v: number) => ((v % total) + total) % total;
  const andar = (passos: number) => setPosicao((p) => p + passos);

  // Troca sozinho: quando o zoom do card do centro termina e a tela inteira
  // fica um pouco à mostra, passa para o próximo card. Para enquanto o mouse
  // está sobre o carrossel.
  const [pausado, setPausado] = useState(false);
  // Botão play/pause: quando pausado pelo usuário, o carrossel não anda sozinho.
  const [tocando, setTocando] = useState(true);

  // Tamanho da tela: no desktop o card do centro é mais largo; no celular
  // todos têm a mesma largura.
  const [desktop, setDesktop] = useState(true);
  const [larguraTrilho, setLarguraTrilho] = useState(1200);
  useEffect(() => {
    const trilho = trilhoRef.current;
    const media = window.matchMedia("(min-width: 1024px)");
    const medir = () => {
      setDesktop(media.matches);
      if (trilho) setLarguraTrilho(trilho.clientWidth);
    };
    medir();
    const observador = new ResizeObserver(medir);
    if (trilho) observador.observe(trilho);
    media.addEventListener("change", medir);
    return () => {
      observador.disconnect();
      media.removeEventListener("change", medir);
    };
  }, []);

  const larguraCelular = Math.min(420, larguraTrilho * LARGURA_CARD_CELULAR);
  const larguraCentro = desktop ? LARGURA_CARD_DESTAQUE : larguraCelular;
  const larguraLado = desktop ? LARGURA_CARD_FECHADO : larguraCelular * 0.88;
  // Distância (em px) do meio do carrossel até o meio do card "d" posições
  // ao lado do card do centro.
  const deslocamentoCard = (d: number) =>
    d === 0
      ? 0
      : Math.sign(d) *
        (larguraCentro / 2 +
          ESPACO_ENTRE_CARDS +
          (Math.abs(d) - 1) * (larguraLado + ESPACO_ENTRE_CARDS) +
          larguraLado / 2);

  // Cards desenhados: o do centro e 6 de cada lado (os das pontas ficam
  // fora da tela, prontos para entrar).
  const LADO = 6;
  const visiveis = Array.from(
    { length: LADO * 2 + 1 },
    (_, i) => posicao - LADO + i,
  );

  // Arrastar (dedo ou mouse) e rolar para o lado no trackpad.
  const arraste = useRef<{ x: number; arrastou: boolean } | null>(null);
  const rodinha = useRef({ soma: 0, ultimo: 0 });
  const aoRolar = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const agora = e.timeStamp;
    const r = rodinha.current;
    if (agora - r.ultimo < 450) return; // um card por gesto
    r.soma += e.deltaX;
    if (Math.abs(r.soma) > 40) {
      andar(r.soma > 0 ? 1 : -1);
      r.soma = 0;
      r.ultimo = agora;
    }
  };

  useEffect(() => {
    if (!inView || pausado || !tocando || reduceMotion) return;
    const espera =
      (PAUSA_NO_DETALHE + DURACAO_ZOOM + DURACAO_PASSEIO + TEMPO_NO_FIM) * 1000;
    const timer = window.setTimeout(() => andar(1), espera);
    return () => window.clearTimeout(timer);
  }, [posicao, inView, pausado, tocando, reduceMotion]);

  const show = inView || !!reduceMotion;
  const enter = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_ENTRADA,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });
  const hidden = { opacity: 0, y: 16 };
  const visible = { opacity: 1, y: 0 };
  const tempo = {
    duration: reduceMotion ? 0 : DURACAO_EXPANSAO,
    ease: [0.4, 0, 0.2, 1] as const,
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

            {/* Carrossel infinito: o card do centro fica em foco. */}
            <motion.div
              className="lg:col-span-2"
              initial={hidden}
              animate={show ? visible : hidden}
              transition={enter(0.15)}
            >
              <ul
                ref={trilhoRef}
                aria-label="Why DARVA"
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
                // Todos os cards ocupam a mesma célula da grade; cada um é
                // empurrado para o lado pelo deslocamento.
                className="relative -mx-6 grid touch-pan-y select-none overflow-hidden pt-8 pb-16 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] lg:mx-[calc(50%-50vw)]"
              >
                {visiveis.map((v) => {
                  const d = v - posicao;
                  const isActive = d === 0;
                  const card = CARDS[indice(v)];
                  const Icone = ICONES[card.icone];
                  const nasPontas = Math.abs(d) >= LADO;
                  return (
                    <motion.li
                      key={v}
                      aria-hidden={nasPontas || undefined}
                      className="col-start-1 row-start-1 self-center justify-self-center"
                      initial={false}
                      animate={{
                        x: deslocamentoCard(d),
                        width: isActive ? larguraCentro : larguraLado,
                        height: desktop
                          ? isActive
                            ? ALTURA_CARDS
                            : ALTURA_CARD_FECHADO
                          : "auto",
                        // Os cards dos lados ficam mais apagados.
                        opacity: isActive ? 1 : OPACIDADE_OUTROS,
                      }}
                      // Passar o mouse num card do lado deixa ele mais visível.
                      whileHover={isActive ? undefined : { opacity: 0.85 }}
                      transition={tempo}
                    >
                      <button
                        type="button"
                        tabIndex={nasPontas ? -1 : undefined}
                        onClick={() => {
                          // Depois de arrastar, o "clique" não conta.
                          if (arraste.current?.arrastou) return;
                          if (!isActive) andar(d);
                        }}
                        aria-current={isActive || undefined}
                        className={[
                          // Todos os cards abertos, no visual azul.
                          "flex size-full cursor-pointer flex-col overflow-hidden rounded-[28px] border border-primary bg-linear-to-b from-primary to-[#2f9aa6] p-5 text-left text-[#0B1D1F] transition-shadow duration-300",
                          isActive
                            ? "shadow-[0_18px_44px_rgba(85,197,208,0.3)]"
                            : "shadow-none",
                        ].join(" ")}
                      >
                        <span className="block w-full">
                          <TelaComZoom
                            src={resolverImagem(card.imagem, arquivosImagens)}
                            alt={`DARVA ${card.titulo} screen`}
                            zoom={card.zoom}
                            ativo={isActive && inView}
                            celular={"celular" in card}
                          />
                        </span>

                        <span
                          className={[
                            "mt-4 flex items-center gap-2 font-display leading-tight lg:mt-auto",
                            isActive
                              ? "text-xl lg:text-[24px]"
                              : "text-lg lg:text-[20px]",
                          ].join(" ")}
                        >
                          <Icone
                            size={isActive ? 24 : 20}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          {card.titulo}
                        </span>

                        <span
                          className={[
                            "mt-2 block leading-relaxed text-[#0B1D1F]/80",
                            isActive ? "text-sm sm:text-[15px]" : "text-sm",
                          ].join(" ")}
                        >
                          {card.descricao}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Setas do carrossel */}
              {/* "relative z-10": as setas ficam por cima da área do carrossel
                  (antes a sobra embaixo dos cards cobria metade dos botões). */}
              <div className="relative z-10 -mt-8 flex justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => andar(-1)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary hover:text-[#0B1D1F]"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={tocando ? "Pause" : "Play"}
                  aria-pressed={!tocando}
                  onClick={() => setTocando((t) => !t)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary hover:text-[#0B1D1F]"
                >
                  {tocando ? (
                    <Pause size={18} aria-hidden="true" />
                  ) : (
                    <Play
                      size={18}
                      aria-hidden="true"
                      className="translate-x-px"
                    />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => andar(1)}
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
