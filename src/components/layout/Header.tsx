"use client";

// 
// "use client";
// 
// 
// import Container from "@/src/components/ui/Container"
// import Button from "@/src/components/ui/Button";
// 
// const navigation = [
//   { label: "About", href: "#about" },
//   { label: "Solutions", href: "#solutions" },
//   { label: "Contact", href: "#contact" },
//   
// ];
// 
// export default function Header() {
//   /*
//   const reduceMotion = useReducedMotion();
//   const transition = (delay: number, duration = 0.4) => ({
//     duration: reduceMotion ? 0 : duration,
//     delay: reduceMotion ? 0 : delay,
//     ease: "easeOut" as const,
//   });
//   */
// 
//   return (
//     <header
//       className="sticky top-0 mt-4 z-50 border-b border-border bg-white/95 backdrop-blur"
//       /*
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={transition(4.4, 0.45)}
//       */
//     >
//       <Container>
//         <div className="flex h-16 items-center justify-between">
// 
//           {/* Logo */}
//           <a
//             href="/"
//             /*
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={transition(4.45, 0.45)}
//             */
//           >
//             <img src="./darva-vector-02.svg" alt="DARVA Logo"  />
//           </a>
// 
//           {/* Navigation */}
//           <nav className="hidden items-center gap-2 md:flex">
//             {navigation.map((item) => (
//               <a
//                 key={item.label}
//                 href={item.href}
//                 /*
//                 initial={{ opacity: 0, y: -8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={transition(5)}
//                 */
//               >
//                 {item.label}
//               </a>
//             ))}
// 
//             {/* Actions */}
//             <div className="flex items-center gap-3 ">
//               <a
//                 href="#login"
//                 className="hidden px-4 py-2 text-[14px] bg-gray-200 rounded-md font-semibold text-gray-600 hover:text-primary hover:bg-gray-300 sm:block"
//                 /*
//                 initial={{ opacity: 0, y: -8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={transition(5.75)}
//                 */
//               >
//                 Login
//               </a>
// 
//               <div
//                 /*
//                 initial={{ opacity: 0, y: -8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={transition(6.25, 0.45)}
//                 */
//               >
//                 <Button href="#contact" className="text-[14px] text-white">
//                   Get Started
//                 </Button>
//               </div>
//             </div>
//           </nav>
//         </div>
//       </Container>
//     </header>
//   );
// }
// 
import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// Quanto da hero precisa ser rolado para o header aparecer antes do fim do
// vídeo (0.5 = metade da altura da tela).
const PARTE_DA_HERO_ROLADA = 0.5;

// Links do menu. "/#..." leva a uma seção da home (funciona de qualquer página);
// "/solutions", "/mobile" e "/pricing" são páginas próprias.
const navigation: { label: string; href?: string }[] = [
  
  { label: "Solutions", href: "/solutions" },
  { label: "Mobile", href: "/mobile" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About Us", href: "/#about" },
  // Sem "href": abre o formulário "Book a Free Demo".
  { label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [videoEnded, setVideoEnded] = useState(false);
  // Menu do celular/tablet (telas menores que 1024px).
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  // Na home, true quando a página já rolou para fora da hero.
  const [pastHero, setPastHero] = useState(false);
  // Na home o header aparece quando o vídeo da hero termina OU quando a
  // página sai da hero pela rolagem. Nas outras páginas aparece direto.
  const isVisible = !isHome || videoEnded || pastHero;

  useEffect(() => {
    const revealHeader = () => setVideoEnded(true);
    window.addEventListener("hero-video-ended", revealHeader);
    return () => window.removeEventListener("hero-video-ended", revealHeader);
  }, []);

  // Considera "fora da hero" quando parte dela já passou pela tela. Depois de
  // aparecer, o header continua visível (mesmo voltando ao topo).
  // Também confere ao carregar (ex.: abrir a home direto em /#contact).
  useEffect(() => {
    if (!isHome) return;
    const checkScroll = () => {
      if (window.scrollY > window.innerHeight * PARTE_DA_HERO_ROLADA) {
        setPastHero(true);
      }
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [isHome]);

  // Fecha o menu com a tecla Esc ou quando a tela passa a ser larga (≥1024px).
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <>
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={
        isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }
      }
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ pointerEvents: isVisible ? "auto" : "none" }}
      aria-hidden={!isVisible}
      inert={!isVisible}
      className="fixed left-1/2 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-[1126px] -translate-x-1/2 rounded-[24px] border border-white/10 bg-[#202020]/90 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-3xl"
    >
      <div className="flex h-16 items-center justify-between gap-3 px-3 sm:px-5 lg:px-4">
        <Link href="/" aria-label="DARVA home" className="shrink-0">
          <Image
            src="/darva-vector-02.svg"
            alt="DARVA Smart Logistics"
            width={239}
            height={32}
            loading="eager"
            className="h-auto w-[clamp(140px,10vw,240px)]"
          
          />
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2 lg:gap-5">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            if (!item.href) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="ui-button hidden cursor-pointer rounded-md px-2 py-2 text-sm font-regular text-white/75 transition-colors hover:text-white lg:inline-flex lg:px-3"
                >
                  {item.label}
                </button>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "ui-button hidden rounded-md px-2 py-2 text-sm font-regular transition-colors hover:text-white lg:inline-flex lg:px-3",
                  isActive ? "text-white" : "text-white/75",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
          <Button
            href="/#contact"
            className="!max-h-none !min-h-8 shrink-0 whitespace-nowrap !rounded-xl !px-3 !text-sm sm:!min-h-8 sm:!px-5 sm:!text-sm lg:!px-7"
          >
            See Plans
          </Button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {/* Menu do celular/tablet: abre abaixo da barra, dentro do próprio header */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="border-t border-white/10 px-3 pt-2 pb-4 sm:px-5">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                if (!item.href) {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          setIsDemoModalOpen(true);
                        }}
                        className="ui-button flex w-full cursor-pointer rounded-lg px-3 py-3 text-left text-base text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={[
                        "ui-button flex rounded-lg px-3 py-3 text-base transition-colors hover:bg-white/10 hover:text-white",
                        isActive ? "bg-white/10 text-white" : "text-white/80",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
    <BookDemoModal
      isOpen={isDemoModalOpen}
      onClose={() => setIsDemoModalOpen(false)}
    />
    </>
  );
}