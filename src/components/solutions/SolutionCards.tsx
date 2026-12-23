"use client";

import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import DemoButton from "@/src/components/solutions/DemoButton";
import FeatureMedia from "@/src/components/solutions/FeatureMedia";
import type {
  SolutionButton,
  SolutionFeature,
} from "@/src/components/solutions/SolutionsPage";
import {
  BookOpen,
  CalendarDays,
  Car,
  CircleCheck,
  FileBadge,
  FilePen,
  FilePlus,
  FolderOpen,
  GraduationCap,
  IdCard,
  ImageIcon,
  LayoutDashboard,
  ListChecks,
  ReceiptText,
  Smartphone,
  Truck,
  UserRound,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ============================================================================
//  AJUSTES
// ============================================================================

const BOTAO_CARD = "View More";
const COR_FUNDO = "#0B1D1F"; // fundo da área dos cards
const INTERVALO_ENTRE_CARDS = 0.08; // segundos entre um card e o próximo

// Cor de cada card, na ordem em que aparecem (1º, 2º, 3º...).
// Use "escuro", "branco" ou "azul". Se houver mais cards que cores,
// a lista recomeça do início.
const CORES_DOS_CARDS: Cor[] = [
  "escuro",
  "branco",
  "azul",
  "branco",
  "azul",
  "escuro",
  "azul",
  "escuro",
  "branco",
  "branco",
  "azul",
  "escuro",
];

// ============================================================================

type Cor = "escuro" | "branco" | "azul";

const TEMAS: Record<
  Cor,
  {
    card: string;
    eyebrow: string;
    text: string;
    button: "primary" | "dark";
    glow?: boolean;
  }
> = {
  escuro: {
    card: "border border-white/60 bg-[#0B1D1F] text-white",
    eyebrow: "text-primary",
    text: "text-white/75",
    button: "primary",
    glow: true,
  },
  branco: {
    card: "bg-white text-[#0B1D1F]",
    eyebrow: "text-primary",
    text: "text-[#0B1D1F]/70",
    button: "primary",
  },
  azul: {
    card: "bg-primary text-[#0B1D1F]",
    eyebrow: "text-[#0B1D1F]",
    text: "text-[#0B1D1F]/80",
    button: "dark",
  },
};

// Nome usado no endereço de cada solução: "Recruitment" -> "recruitment".
// O footer usa os mesmos nomes: /solutions#recruitment, /solutions#workforce...
export function slugSolucao(nome: string) {
  return nome.trim().toLowerCase().replace(/\s+/g, "-");
}

export default function SolutionCards({
  features,
}: {
  features: SolutionFeature[];
}) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Links do tipo /solutions#recruitment (ex.: no footer) abrem o modal do item.
  // O nome depois do # é a etiqueta do card em minúsculas, sem espaços.
  useEffect(() => {
    const abrirPeloEndereco = () => {
      const alvo = decodeURIComponent(window.location.hash.slice(1));
      if (!alvo) return;
      const index = features.findIndex(
        (feature) => slugSolucao(feature.eyebrow) === slugSolucao(alvo),
      );
      if (index === -1) return;
      document.getElementById("features")?.scrollIntoView({ block: "start" });
      setOpenIndex(index);
    };
    // Espera a página montar antes de abrir (vindo de outra página).
    const espera = window.setTimeout(abrirPeloEndereco, 0);
    window.addEventListener("hashchange", abrirPeloEndereco);
    return () => {
      window.clearTimeout(espera);
      window.removeEventListener("hashchange", abrirPeloEndereco);
    };
  }, [features]);

  const fecharModal = () => {
    setOpenIndex(null);
    // Limpa o #item do endereço, para o mesmo link funcionar de novo.
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  return (
    <section
      id="features"
      className="py-20 sm:py-28"
      style={{ backgroundColor: COR_FUNDO }}
    >
      <Container>
        <ul
          ref={ref}
          className="mx-auto grid max-w-[1126px] gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const tema = TEMAS[CORES_DOS_CARDS[index % CORES_DOS_CARDS.length]];
            return (
              <motion.li
                key={feature.eyebrow}
                initial={{ opacity: 0, y: 24 }}
                animate={
                  inView || reduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 24 }
                }
                // Hover: o card sobe um pouco e ganha uma sombra suave.
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : (index % 6) * INTERVALO_ENTRE_CARDS,
                  ease: "easeOut",
                  y: { duration: 0.3, ease: "easeOut" },
                }}
                className={`flex flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(85,197,208,0.28)] ${tema.card}`}
              >
                {/* Ilustração */}
                <div className="relative mx-auto aspect-[310/280] w-full max-w-[310px]">
                  {feature.illustration ? (
                    <Image
                      src={feature.illustration}
                      alt=""
                      fill
                      sizes="310px"
                      className="object-contain"
                    />
                  ) : (
                    // Espaço reservado até a ilustração ser adicionada.
                    <div
                      aria-hidden="true"
                      className="grid size-full place-items-center rounded-xl border border-dashed border-current/25 opacity-40"
                    >
                      <ImageIcon size={40} strokeWidth={1.25} />
                    </div>
                  )}
                </div>

                <p
                  className={`mt-6 text-sm font-semibold uppercase tracking-[0.06em] ${tema.eyebrow}`}
                >
                  {feature.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-normal leading-[1.1] sm:text-[28px]">
                  {feature.title}
                </h2>
                <p className={`mt-2 mb-6 text-sm leading-relaxed ${tema.text}`}>
                  {feature.description}
                </p>

                <Button
                  type="button"
                  variant={tema.button}
                  onClick={() => setOpenIndex(index)}
                  className={[
                    "mt-auto !max-h-none !min-h-11 w-full !rounded-lg !text-sm",
                    tema.glow ? "shadow-[0_0_18px_rgba(85,197,208,0.55)]" : "",
                  ].join(" ")}
                >
                  {BOTAO_CARD}
                  <span className="sr-only">: {feature.eyebrow}</span>
                </Button>
              </motion.li>
            );
          })}
        </ul>
      </Container>

      <FeatureDialog
        feature={openIndex === null ? null : features[openIndex]}
        onClose={fecharModal}
      />
    </section>
  );
}

// --- Modal com os detalhes do item (abre ao clicar em "View More") -----------

// Ícones que os botões do modal podem usar (nome -> ícone).
const ICONES_DOS_BOTOES: Record<string, LucideIcon> = {
  perfil: UserRound,
  calendario: CalendarDays,
  dbs: FileBadge,
  caminhao: Truck,
  contrato: FilePen,
  carro: Car,
  novo: FilePlus,
  livro: BookOpen,
  curso: GraduationCap,
  avaliacao: ListChecks,
  documento: IdCard,
  pasta: FolderOpen,
  recibo: ReceiptText,
  carteira: Wallet,
  painel: LayoutDashboard,
  celular: Smartphone,
  check: CircleCheck,
};

function FeatureDialog({
  feature,
  onClose,
}: {
  feature: SolutionFeature | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (feature && !dialog.open) dialog.showModal();
    if (!feature && dialog.open) dialog.close();
    // Trava a rolagem da página enquanto o modal está aberto.
    document.body.style.overflow = feature ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [feature]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="feature-dialog-title"
      className="m-auto w-[calc(100%-24px)] max-w-[1280px] overflow-hidden rounded-3xl bg-white p-0 text-[#0B1D1F] backdrop:bg-black/80"
    >
      {feature && (
        // "key": cada item abre com os botões e o slider do começo.
        <ConteudoDoModal
          key={feature.eyebrow}
          feature={feature}
          onClose={onClose}
        />
      )}
    </dialog>
  );
}

function ConteudoDoModal({
  feature,
  onClose,
}: {
  feature: SolutionFeature;
  onClose: () => void;
}) {
  const slidesGerais =
    feature.slides ??
    (feature.image
      ? [{ src: feature.image, alt: feature.imageAlt ?? feature.title }]
      : null);

  // Botões do painel azul; sem "buttons", usa os itens da lista de detalhes.
  const botoes = useMemo(
    () =>
      feature.buttons ??
      (feature.details?.flatMap((g) => g.items) ?? feature.bullets ?? []).map(
        (label): SolutionButton => ({
          label,
        }),
      ),
    [feature],
  );

  const [selecionado, setSelecionado] = useState(0);
  const [slide, setSlide] = useState(botoes[0]?.slide ?? 0);

  // Celular/tablet: os botões são um carrossel horizontal, como na seção App
  // da home. Mantém o botão escolhido no centro (rola só a faixa de botões).
  const reduceMotion = useReducedMotion();
  const faixaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const faixa = faixaRef.current;
    const botao = faixa?.children[selecionado] as HTMLElement | undefined;
    if (!faixa || !botao || faixa.scrollWidth <= faixa.clientWidth) return;
    faixa.scrollTo({
      left: botao.offsetLeft - (faixa.clientWidth - botao.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [selecionado, reduceMotion]);

  // Botão com imagens próprias: o slider mostra só as dele.
  const slidesDoBotao = botoes[selecionado]?.slides;
  const slides = slidesDoBotao ?? slidesGerais;

  // Botão clicado: fica em destaque e o slider mostra as imagens dele.
  const escolher = (index: number) => {
    if (index === selecionado) return;
    setSelecionado(index);
    setSlide(botoes[index].slide ?? 0);
  };
  // Slider trocou sozinho: destaca o botão daquela imagem (se houver).
  const aoTrocarSlide = useCallback(
    (index: number) => {
      setSlide(index);
      if (slidesDoBotao) return;
      const botao = botoes.findIndex((b) => b.slide === index);
      if (botao !== -1) setSelecionado(botao);
    },
    [botoes, slidesDoBotao],
  );

  return (
    <div className="relative">
      {/* Fechar: fica sempre no canto de cima, mesmo rolando o modal. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white/70 text-[#0B1D1F] hover:bg-white sm:right-6 sm:top-6 lg:bg-transparent lg:hover:bg-white/30"
      >
        <X size={30} strokeWidth={1.75} />
      </button>
      <div className="grid max-h-[92vh] grid-cols-[minmax(0,1fr)] overflow-y-auto lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Esquerda: slider de telas */}
        <div className="flex items-center bg-white p-6 sm:p-10">
          {slides ? (
            <div className="mb-7 w-full">
              <FeatureMedia
                // Recomeça o slider quando as imagens mudam de botão.
                key={slides[0].src}
                slides={slides}
                ativo={slide}
                aoTrocar={aoTrocarSlide}
              />
            </div>
          ) : feature.illustration ? (
            <div className="relative mx-auto aspect-[310/280] w-full max-w-[420px]">
              <Image
                src={feature.illustration}
                alt=""
                fill
                sizes="420px"
                className="object-contain"
              />
            </div>
          ) : null}
        </div>

        {/* Direita: texto e botões, no azul */}
        <div className="relative flex flex-col bg-primary p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.06em] sm:text-base">
            {feature.eyebrow}
          </p>
          <h2
            id="feature-dialog-title"
            className="mt-1 pr-10 font-display text-3xl font-normal leading-[1.1] sm:text-[40px]"
          >
            {feature.title}
          </h2>
          <p className="mt-3 leading-relaxed text-[#0B1D1F]/85 sm:text-lg">
            {feature.description}
          </p>

          {botoes.length > 0 && (
            <div
              ref={faixaRef}
              className="relative -mx-6 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 py-3 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:mt-8 lg:grid lg:grid-cols-2 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
            >
              {botoes.map((botao, index) => {
                const ativo = index === selecionado;
                const Icone =
                  ICONES_DOS_BOTOES[botao.icon ?? "check"] ?? CircleCheck;
                return (
                  <button
                    key={botao.label}
                    type="button"
                    aria-pressed={ativo}
                    onClick={() => escolher(index)}
                    className={[
                      "flex cursor-pointer items-center gap-2 rounded-lg p-2 max-lg:min-h-11 max-lg:shrink-0 max-lg:snap-center max-lg:whitespace-nowrap max-lg:px-4 text-left leading-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D1F]",
                      // Desktop: se o último botão sobrar sozinho na linha, ocupa a
                      // largura toda.
                      "lg:last:odd:col-span-2",
                      ativo
                        ? "bg-white text-[#0B1D1F] shadow-[0_6px_16px_rgba(11,29,31,0.18)]"
                        : "bg-white/45 text-[#0B1D1F]/65 hover:bg-white/70 hover:text-[#0B1D1F]",
                    ].join(" ")}
                  >
                    <Icone
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span
                      className={ativo ? "text-sm font-semibold" : "text-sm"}
                    >
                      {botao.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-5 lg:mt-auto lg:pt-8">
            <DemoButton variant="dark" />
          </div>
        </div>
      </div>
    </div>
  );
}
