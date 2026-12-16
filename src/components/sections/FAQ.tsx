"use client";

import Container from "@/src/components/ui/Container";
import { Minus, Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useId, useRef, useState } from "react";

// ============================================================================
//  TEXTOS — edite o que está entre aspas.
// ============================================================================

const ETIQUETA = "Everything you need to know";
const TITULO = "Frequently asked questions";
const SUBTITULO =
  "Find answers to the most common questions about DARVA and discover how we can transform your business.";

// Cada pergunta tem uma `question` e uma `answer`.
// Dentro de `answer`:
//   - um texto entre aspas "..."      → vira um parágrafo
//   - uma lista entre colchetes [...] → vira uma lista com marcadores
const FAQS: { question: string; answer: (string | string[])[] }[] = [
  {
    question: "Is DARVA free to use?",
    answer: [
      "Yes! DARVA is completely free for logistics operators. We charge a small service fee starting from just £0.26 per day, per contractor, which is paid directly by the contractor for using the platform.",
      "This means your business can benefit from a powerful logistics management platform without the burden of expensive software subscriptions.",
    ],
  },
  {
    question: "Can I manage my entire operation with DARVA?",
    answer: [
      "Absolutely! DARVA is an all-in-one logistics management platform that connects every department within your business.",
      "From recruitment, onboarding and workforce management to operations, scheduling, fleet management, maintenance, compliance, training and finance, everything is managed within one centralised platform.",
      "No more disconnected systems or endless spreadsheets. One platform, complete control.",
    ],
  },
  {
    question: "What can I do with the DARVA mobile app?",
    answer: [
      "The DARVA mobile app empowers your workforce to manage their day-to-day activities directly from their smartphones.",
      "With the app, users can:",
      [
        "Complete recruitment and onboarding",
        "Carry out vehicle inspections",
        "View invoices and raise disputes",
        "Communicate directly with departments",
        "Complete daily tasks",
        "Report vehicle damage",
        "Upload and manage documents",
        "Sign documents electronically",
        "Monitor their performance",
        "Manage work availability",
        "View work schedules",
        "Manage bookings",
        "Access training and assessments",
        "Receive important updates and notifications",
      ],
      "And much more all from one easy-to-use mobile app.",
    ],
  },
  {
    question: "Can I customise DARVA with my own company branding?",
    answer: [
      "Yes! DARVA offers white-label solutions, allowing your business to deliver a branded digital experience to your workforce.",
      "With your company logo, colours and visual identity, you can maintain your brand throughout the digital experience whilst benefiting from DARVA's powerful technology.",
      "Your brand. Our technology.",
    ],
  },
  {
    question: "Is DARVA suitable for businesses of all sizes?",
    answer: [
      "Yes! Whether you manage a small team of contractors or thousands of workers across multiple operational locations, DARVA is designed to grow alongside your business.",
      "Our scalable technology adapts to your operational needs, helping you manage your business efficiently without adding unnecessary complexity.",
    ],
  },
  {
    question: "Can DARVA help my business stay compliant?",
    answer: [
      "Absolutely. DARVA simplifies compliance management by centralising documentation, monitoring expiry dates, supporting driving licence and right-to-work checks, managing digital signatures and automating important notifications.",
      "Our compliance tools help you stay ahead of requirements, reduce administrative workloads and minimise operational risks.",
    ],
  },
  {
    question: "Is my business data secure with DARVA?",
    answer: [
      "Data security and privacy are at the heart of DARVA's technology.",
      "Our cloud-based platform is designed with security, controlled access and data protection in mind. Role-based permissions allow you to control who can access specific information and functionalities within your organisation.",
      "We take the protection of your business and workforce data seriously.",
    ],
  },
  {
    question: "How do I get started with DARVA?",
    answer: [
      "Getting started is simple. Book a demonstration with our team, and we'll introduce you to the platform, understand your operational requirements and guide you through the implementation process.",
      "Our team will support you throughout your transition, helping you configure the platform, onboard your workforce and get your business up and running with DARVA.",
    ],
  },
];

// ============================================================================
//  AJUSTES — mude só os números abaixo.
// ============================================================================

// --- Tamanhos de fonte (em pixels): celular → desktop ---
const FONTE_TITULO_CELULAR = 32; // "Frequently asked questions"
const FONTE_TITULO_DESKTOP = 56;
const FONTE_SUBTITULO_CELULAR = 14;
const FONTE_SUBTITULO_DESKTOP = 16;
const FONTE_PERGUNTA_CELULAR = 16;
const FONTE_PERGUNTA_DESKTOP = 20;
const FONTE_RESPOSTA_CELULAR = 14;
const FONTE_RESPOSTA_DESKTOP = 16;

// --- Comportamento ---
const PERGUNTA_ABERTA_NO_INICIO = 1; // número da pergunta aberta (0 = todas fechadas)

// --- Tempo da animação (em segundos) ---
const DURACAO_ABRIR_FECHAR = 0.35; // abrir/fechar uma resposta
const DURACAO_ENTRADA = 0.6; // título e perguntas aparecendo ao rolar
const INTERVALO_ENTRE_PERGUNTAS = 0.08; // tempo entre uma pergunta e a próxima

// ============================================================================
//  Daqui para baixo é o código da seção — não precisa mexer.
// ============================================================================

// Cria um tamanho que cresce de forma suave entre 375px e 1280px de tela.
function fluidSize(min: number, max: number) {
  const slope = (max - min) / (1280 - 375);
  const base = min - slope * 375;
  return `clamp(${min}px, ${base.toFixed(2)}px + ${(slope * 100).toFixed(3)}vw, ${max}px)`;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(
    PERGUNTA_ABERTA_NO_INICIO > 0 ? PERGUNTA_ABERTA_NO_INICIO - 1 : null,
  );
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  const show = inView || !!reduceMotion;
  const enter = (delay: number) => ({
    duration: reduceMotion ? 0 : DURACAO_ENTRADA,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-primary py-20 sm:py-28"
    >
      <Container>
        <div ref={ref}>
          <motion.p
            className="font-semibold uppercase tracking-[0.04em] text-[#0B1D1F]"
            style={{ fontSize: fluidSize(13, 16) }}
            initial={{ opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={enter(0)}
          >
            {ETIQUETA}
          </motion.p>
          <motion.h2
            id="faq-title"
            className="mt-1 font-display font-normal leading-[1.1] tracking-[-0.01em] text-[#0B1D1F]"
            style={{
              fontSize: fluidSize(FONTE_TITULO_CELULAR, FONTE_TITULO_DESKTOP),
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={enter(0.1)}
          >
            {TITULO}
          </motion.h2>
          <motion.p
            className="mt-2 max-w-[720px] leading-relaxed text-[#0B1D1F]/80 sm:mt-3"
            style={{
              fontSize: fluidSize(
                FONTE_SUBTITULO_CELULAR,
                FONTE_SUBTITULO_DESKTOP,
              ),
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={enter(0.2)}
          >
            {SUBTITULO}
          </motion.p>

          <ul className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-q${index}`;
              const panelId = `${baseId}-a${index}`;
              const Icon = isOpen ? Minus : Plus;

              return (
                <motion.li
                  key={faq.question}
                  initial={{ opacity: 0, y: 16 }}
                  animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={enter(0.3 + index * INTERVALO_ENTRE_PERGUNTAS)}
                  className={[
                    "rounded-xl border-2 transition-colors duration-300",
                    isOpen
                      ? "border-[#0B1D1F] bg-white shadow-[0_6px_16px_rgba(11,29,31,0.18)]"
                      : "border-transparent bg-white/45 hover:bg-white/70",
                  ].join(" ")}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D1F] sm:px-6 sm:py-5"
                    >
                      <span
                        className={[
                          "leading-snug transition-colors duration-300",
                          isOpen
                            ? "font-bold text-[#0B1D1F]"
                            : "font-normal text-[#0B1D1F]/70",
                        ].join(" ")}
                        style={{
                          fontSize: fluidSize(
                            FONTE_PERGUNTA_CELULAR,
                            FONTE_PERGUNTA_DESKTOP,
                          ),
                        }}
                      >
                        {index + 1}. {faq.question}
                      </span>
                      <Icon
                        aria-hidden="true"
                        size={20}
                        strokeWidth={1.75}
                        className={isOpen ? "shrink-0 text-[#0B1D1F]" : "shrink-0 text-[#0B1D1F]/70"}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : DURACAO_ABRIR_FECHAR,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div
                          className="space-y-3 px-4 pb-5 leading-relaxed text-[#202020] sm:px-6 sm:pb-6"
                          style={{
                            fontSize: fluidSize(
                              FONTE_RESPOSTA_CELULAR,
                              FONTE_RESPOSTA_DESKTOP,
                            ),
                          }}
                        >
                          {faq.answer.map((block, blockIndex) =>
                            Array.isArray(block) ? (
                              <ul
                                key={blockIndex}
                                className="grid list-disc gap-x-8 gap-y-1 pl-5 marker:text-primary-dark sm:grid-cols-2"
                              >
                                {block.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            ) : (
                              <p key={blockIndex} className="max-w-[900px]">
                                {block}
                              </p>
                            ),
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
