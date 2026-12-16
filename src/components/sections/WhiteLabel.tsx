"use client";

import Container from "@/src/components/ui/Container";
import { ImagePlus, RotateCcw, X } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  type ChangeEvent,
  type CSSProperties,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { HexColorInput, HexColorPicker } from "react-colorful";

// ============================================================================
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "White Label";
const TITULO = "Our Technology. Your Brand.";
const TEXTO =
  "DARVA's white-label capabilities allow your business to maintain its identity whilst benefiting from powerful, integrated logistics technology.";
const BOTAO_COR = "Your Brand Color";
const BOTAO_LOGO = "Upload your brand";
const DICA_LOGO =
  "Horizontal logo · PNG, SVG, WebP or JPG · 600 × 120 px · max. 500 KB";

// ============================================================================
//  AJUSTES — mude só os valores abaixo.
// ============================================================================

const COR_PADRAO = "#59C6D3"; // cor das telas antes do visitante escolher
const CORES_SUGERIDAS = [
  "#59C6D3",
  "#2563EB",
  "#7C3AED",
  "#DB2777",
  "#EA580C",
  "#16A34A",
  "#0F172A",
];
const TAMANHO_MAX_LOGO_KB = 500; // arquivos maiores são recusados
const DIMENSAO_MAX_LOGO_PX = 3000; // largura/altura máxima aceita
// Proporção mínima do logo (largura ÷ altura). 2 = pelo menos 2x mais largo
// que alto. Logos mais "altos" que isso são recusados, porque não cabem no
// espaço do logo da tela de login sem invadir o formulário.
const PROPORCAO_MINIMA_LOGO = 2;

const FONTE_TITULO_CELULAR = 32;
const FONTE_TITULO_DESKTOP = 48;
const DURACAO_ENTRADA = 0.6; // segundos

// Entrada dos aparelhos (quando eles aparecem na tela)
const DURACAO_MACBOOK = 1; // tempo do MacBook aparecendo
const DURACAO_IPHONE = 0.9; // tempo do iPhone aparecendo
const ATRASO_IPHONE = 0.55; // quanto tempo depois do MacBook o iPhone começa

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

const fluidSize = (min: number, max: number) =>
  `clamp(${min}px, calc(${min}px + (${max} - ${min}) * ((100vw - 375px) / 905)), ${max}px)`;

// Espaço do logo na tela de login (em % da tela), igual ao logo original.
const LOGO_AREA: CSSProperties = {
  left: "36.577%",
  top: "27.32%",
  width: "26.846%",
  height: "8.247%",
};

const ACCEPTED_TYPES = ["image/png", "image/svg+xml", "image/webp", "image/jpeg"];

// --- Cores ------------------------------------------------------------------

type Hsv = { h: number; s: number; v: number };

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hexToHsv(hex: string): Hsv {
  const [r, g, b] = hexToRgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
}

function hsvToHex({ h, s, v }: Hsv) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return (
    "#" +
    [f(5), f(3), f(1)]
      .map((c) => Math.round(c * 255).toString(16).padStart(2, "0"))
      .join("")
  );
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrastWithWhite = (hex: string) => 1.05 / (luminance(hex) + 0.05);

/** Gera todos os tons das telas a partir da cor escolhida. */
function buildPalette(primary: string) {
  const { h, s } = hexToHsv(primary);
  // Cores quase cinza geram tons quase cinza (mantém o "tom" escolhido).
  const k = Math.min(1, s / 0.25);
  const tone = (sat: number, v: number) => hsvToHex({ h, s: sat * k, v });

  // Tom médio do degradê: escurece até o texto branco ficar legível.
  let midV = 0.49;
  while (contrastWithWhite(tone(0.83, midV)) < 4.5 && midV > 0.2) midV -= 0.02;

  return {
    "--wl-primary": primary,
    "--wl-login-bg": tone(0.16, 0.98), // saturação 16%, brilho 98%
    "--wl-light": tone(0.12, 0.99), // quase branco, no tom da cor
    "--wl-tint": tone(0.25, 0.98),
    "--wl-text-tint": tone(0.06, 1),
    "--wl-dark": tone(0.8, 0.26), // início escuro do degradê
    "--wl-mid": tone(0.83, midV), // fim (tom médio) do degradê
    "--wl-darkest": tone(1, 0.2),
  } as CSSProperties;
}

// --- SVGs das telas -----------------------------------------------------------

function useSvg(url: string) {
  const [markup, setMarkup] = useState("");
  useEffect(() => {
    let alive = true;
    fetch(url)
      .then((r) => (r.ok ? r.text() : ""))
      .then((text) => alive && setMarkup(text))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [url]);
  return markup;
}

function readImageSize(src: string) {
  return new Promise<{ width: number; height: number }>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = reject;
    img.src = src;
  });
}

// --- Seção -------------------------------------------------------------------

export default function WhiteLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const show = inView || !!reduceMotion;
  const devicesRef = useRef<HTMLDivElement>(null);
  const devicesInView = useInView(devicesRef, { once: true, amount: 0.35 });
  const showDevices = devicesInView || !!reduceMotion;

  const [color, setColor] = useState(COR_PADRAO);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState("");
  const pickerRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const loginSvg = useSvg("/white-label/themed/login.svg");
  const appSvg = useSvg("/white-label/themed/app.svg");
  const palette = useMemo(() => buildPalette(color), [color]);

  // Fecha o painel de cor ao clicar fora ou apertar Esc.
  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setPickerOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPickerOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

  // Libera a memória do logo anterior.
  useEffect(() => {
    return () => {
      if (logoUrl) URL.revokeObjectURL(logoUrl);
    };
  }, [logoUrl]);

  async function handleLogo(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setLogoError("Please upload a PNG, SVG, WebP or JPG file.");
      return;
    }
    if (file.size > TAMANHO_MAX_LOGO_KB * 1024) {
      setLogoError(
        `File too large (${Math.round(file.size / 1024)} KB). Max. ${TAMANHO_MAX_LOGO_KB} KB.`,
      );
      return;
    }

    const url = URL.createObjectURL(file);
    try {
      const { width, height } = await readImageSize(url);
      if (
        file.type !== "image/svg+xml" &&
        (width > DIMENSAO_MAX_LOGO_PX || height > DIMENSAO_MAX_LOGO_PX)
      ) {
        URL.revokeObjectURL(url);
        setLogoError(
          `Image too big (${width} × ${height} px). Recommended: 600 × 120 px.`,
        );
        return;
      }
      if (width > 0 && height > 0 && width / height < PROPORCAO_MINIMA_LOGO) {
        URL.revokeObjectURL(url);
        setLogoError(
          `This logo is too tall for the login screen (${width} × ${height} px). The logo area is a horizontal strip, so a square or vertical logo would cover the login form.` ,
        );
        return;
      }
    } catch {
      URL.revokeObjectURL(url);
      setLogoError("We couldn't read this image. Please try another file.");
      return;
    }

    setLogoError("");
    setLogoUrl(url);
  }

  const enter = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_ENTRADA,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });
  const hidden = { opacity: 0, y: 16 };
  const visible = { opacity: 1, y: 0 };

  const pillButton =
    "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md max-sm:w-full bg-[#e9eded] px-4 text-sm font-semibold text-[#202020] transition-colors duration-200 hover:bg-[#dde3e3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <section
      id="white-label"
      aria-labelledby="white-label-title"
      className="overflow-hidden bg-[#FAFAFA] py-20 sm:py-28"
    >
      <Container>
        <div ref={ref} className="mx-auto max-w-[1126px]">
          {/* Cabeçalho */}
          <motion.p
            className="text-sm font-semibold uppercase tracking-[0.06em] text-primary"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0)}
          >
            {ETIQUETA}
          </motion.p>
          <motion.h2
            id="white-label-title"
            className="mt-1 font-display font-normal leading-[1.1] text-[#202020]"
            style={{ fontSize: fluidSize(FONTE_TITULO_CELULAR, FONTE_TITULO_DESKTOP) }}
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0.1)}
          >
            {TITULO}
          </motion.h2>
          <motion.p
            className="mt-3 max-w-[760px] leading-relaxed text-[#6b6b6b]"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0.2)}
          >
            {TEXTO}
          </motion.p>

          {/* Controles */}
          <motion.div
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start"
            initial={hidden}
            animate={show ? visible : hidden}
            transition={enter(0.3)}
          >
            <div ref={pickerRef} className="relative max-sm:w-full">
              <button
                type="button"
                className={pillButton}
                aria-expanded={pickerOpen}
                aria-controls="white-label-picker"
                onClick={() => setPickerOpen((o) => !o)}
              >
                <span
                  aria-hidden="true"
                  className="size-4 rounded-full ring-1 ring-black/15"
                  style={{ backgroundColor: color }}
                />
                {BOTAO_COR}
              </button>

              {pickerOpen && (
                <div
                  id="white-label-picker"
                  role="dialog"
                  aria-label="Choose your brand color"
                  className="absolute left-0 top-full z-30 mt-2 w-[248px] rounded-xl border border-black/10 bg-white p-3 shadow-[0_12px_32px_rgba(0,0,0,0.18)] [&_.react-colorful]:!h-[180px] [&_.react-colorful]:!w-full [&_.react-colorful__hue]:!mt-3 [&_.react-colorful__hue]:!h-3 [&_.react-colorful__hue]:!rounded-full [&_.react-colorful__pointer]:!size-4 [&_.react-colorful__saturation]:!rounded-md [&_.react-colorful__saturation]:!border-b-0"
                >
                  <HexColorPicker color={color} onChange={setColor} />

                  <div className="mt-3 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="size-8 shrink-0 rounded-md ring-1 ring-black/10"
                      style={{ backgroundColor: color }}
                    />
                    <label className="flex h-8 flex-1 items-center rounded-md border border-black/15 px-2 text-sm text-[#202020] focus-within:border-primary">
                      <span className="mr-1 text-[#8a8a8a]">#</span>
                      <HexColorInput
                        color={color}
                        onChange={setColor}
                        aria-label="Hex color code"
                        className="w-full bg-transparent uppercase outline-none"
                      />
                    </label>
                    <button
                      type="button"
                      title="Reset color"
                      aria-label="Reset color"
                      onClick={() => setColor(COR_PADRAO)}
                      className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-[#6b6b6b] hover:bg-black/5"
                    >
                      <RotateCcw size={15} />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {CORES_SUGERIDAS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={`Use color ${c}`}
                        onClick={() => setColor(c)}
                        className={[
                          "size-6 cursor-pointer rounded-md ring-1 ring-black/10 transition-transform hover:scale-110",
                          c.toLowerCase() === color.toLowerCase()
                            ? "outline-2 outline-offset-1 outline-[#202020]"
                            : "",
                        ].join(" ")}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="max-sm:w-full">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={pillButton}
                  onClick={() => fileRef.current?.click()}
                  aria-describedby="white-label-logo-hint"
                >
                  <ImagePlus size={16} aria-hidden="true" />
                  {BOTAO_LOGO}
                </button>
                {logoUrl && (
                  <button
                    type="button"
                    onClick={() => setLogoUrl(null)}
                    className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 text-sm text-[#6b6b6b] hover:bg-black/5"
                  >
                    <X size={14} aria-hidden="true" />
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".png,.svg,.webp,.jpg,.jpeg,image/png,image/svg+xml,image/webp,image/jpeg"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={handleLogo}
              />
              <p id="white-label-logo-hint" className="mt-1.5 text-xs text-[#8a8a8a]">
                {DICA_LOGO}
              </p>
              {logoError && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#DC3E42]">
                  {logoError}
                </p>
              )}
            </div>
          </motion.div>

          {/* Aparelhos */}
          <div
            ref={devicesRef}
            className="relative mx-auto mt-10 aspect-[100/61] w-full sm:mt-12 sm:aspect-[100/48.6]"
            style={palette}
          >
            {/* MacBook com a tela de login */}
            <motion.div
              className="absolute bottom-0 left-0 w-[78%] sm:w-[79.4%]"
              initial={{ opacity: 0, y: 48, scale: 0.97, filter: "blur(6px)" }}
              animate={
                showDevices
                  ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, y: 48, scale: 0.97, filter: "blur(6px)" }
              }
              transition={{
                duration: reduceMotion ? 0 : DURACAO_MACBOOK,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="relative">
                <Image
                  src="/white-label/Macbook.png"
                  alt=""
                  width={1864}
                  height={1126}
                  sizes="(min-width: 1280px) 820px, 88vw"
                  className="h-auto w-full"
                />
                <div className="absolute left-[10.086%] top-[1.954%] h-[85.968%] w-[79.828%] overflow-hidden bg-black">
                  <div
                    role="img"
                    aria-label="Login screen preview with your brand"
                    className={[
                      "relative size-full [&>svg]:block [&>svg]:size-full [&_*]:transition-[fill,stroke,stop-color] [&_*]:duration-300",
                      logoUrl ? "[&_.wl-default-logo]:hidden" : "",
                    ].join(" ")}
                    dangerouslySetInnerHTML={{ __html: loginSvg }}
                  />
                  {logoUrl && (
                    <div
                      className="absolute flex items-center justify-center overflow-hidden"
                      style={LOGO_AREA}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logoUrl}
                        alt="Your logo"
                        className="block h-full w-full object-contain"
                      />
                    </div>
                  )}
                  {/* Notch */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 h-[3.2%] w-[12%] -translate-x-1/2 rounded-b-[6px] bg-black"
                  />
                </div>
              </div>
            </motion.div>

            {/* iPhone com o app */}
            <motion.div
              className="absolute bottom-0 right-0 z-10 w-[30%] sm:w-[23.9%]"
              initial={{ opacity: 0, x: 40, y: 24, filter: "blur(6px)" }}
              animate={
                showDevices
                  ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, x: 40, y: 24, filter: "blur(6px)" }
              }
              transition={{
                duration: reduceMotion ? 0 : DURACAO_IPHONE,
                delay: reduceMotion ? 0 : ATRASO_IPHONE,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="relative">
                <Image
                  src="/white-label/Iphone.png"
                  alt=""
                  width={537}
                  height={1090}
                  sizes="(min-width: 1280px) 260px, 30vw"
                  className="h-auto w-full"
                />
                <div className="absolute left-[4.376%] top-[1.835%] h-[96.88%] w-[90.875%] overflow-hidden rounded-[13%/6.2%] bg-white">
                  <div
                    role="img"
                    aria-label="DARVA app preview with your brand color"
                    className="size-full [&>svg]:block [&>svg]:size-full [&_*]:transition-[fill,stroke,stop-color] [&_*]:duration-300"
                    dangerouslySetInnerHTML={{ __html: appSvg }}
                  />
                  {/* Dynamic Island */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[1.4%] h-[3.1%] w-[31%] -translate-x-1/2 rounded-full bg-black"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
