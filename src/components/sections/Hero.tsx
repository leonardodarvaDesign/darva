"use client";

import Link from "next/link";
import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// 
// "use client";
// 
// import Container from "@/src/components/ui/Container";
// import Button from "@/src/components/ui/Button";
// import Image from "next/image";
// import { ArrowUpRight } from "lucide-react";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion, useReducedMotion } from "motion/react";
// import { createPortal } from "react-dom";
// 
// function entranceTransition(
//   reduceMotion: boolean | null,
//   delay: number,
//   duration: number,
// ) {
//   return {
//     duration: reduceMotion ? 0 : duration,
//     delay: reduceMotion ? 0 : delay,
//     ease: "easeOut" as const,
//   };
// }
// 
// const PRELOADER_STORAGE_KEY = "darva-home-preloader-seen";
// 
// function FirstVisitPreloader({ onComplete }: { onComplete: () => void }) {
//   const [portalReady, setPortalReady] = useState(false);
//   const [isVisible, setIsVisible] = useState(false);
//   const [word, setWord] = useState<"To" | "From">("To");
//   const [showText, setShowText] = useState(false);
//   const [isProgressing, setIsProgressing] = useState(false);
//   const headerRef = useRef<HTMLElement | null>(null);
// 
//   useEffect(() => {
//     if (sessionStorage.getItem(PRELOADER_STORAGE_KEY)) {
//       onComplete();
//       return;
//     }
// 
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       sessionStorage.setItem(PRELOADER_STORAGE_KEY, "true");
//       onComplete();
//       return;
//     }
// 
//     document.body.dataset.preloading = "true";
//     headerRef.current = document.querySelector("header");
//     if (headerRef.current) {
//       headerRef.current.style.visibility = "hidden";
//     }
// 
//     const startTimeout = setTimeout(() => {
//       setPortalReady(true);
//       setIsVisible(true);
//     }, 0);
// 
//     const textTimeout = setTimeout(() => setShowText(true), 400);
//     const wordTimeouts: ReturnType<typeof setTimeout>[] = [];
//     (["From", "To", "From"] as const).forEach((nextWord, index) => {
//       wordTimeouts.push(
//         setTimeout(() => setWord(nextWord), 1_100 + index * 1_200),
//       );
//     });
//     const progressTimeout = setTimeout(() => setIsProgressing(true), 1_100);
// 
//     return () => {
//       clearTimeout(startTimeout);
//       clearTimeout(textTimeout);
//       wordTimeouts.forEach(clearTimeout);
//       clearTimeout(progressTimeout);
//       delete document.body.dataset.preloading;
//       headerRef.current?.style.removeProperty("visibility");
//     };
//   }, [onComplete]);
// 
//   if (!portalReady) {
//     return null;
//   }
// 
//   return createPortal(
//     <AnimatePresence
//       onExitComplete={() => {
//         delete document.body.dataset.preloading;
//         headerRef.current?.style.removeProperty("visibility");
//         setPortalReady(false);
//         onComplete();
//       }}
//     >
//       {isVisible && (
//         <motion.div
//           key="home-preloader"
//           className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
//           initial={{ opacity: 1 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.9, ease: "easeInOut" }}
//         >
//           <div className="w-[min(350px,90vw)]">
//             <div className="flex items-center gap-[9.14%]">
//               <motion.div
//                 initial={{ opacity: 0, y: 8 }}
//                 animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 8 }}
//                 transition={{ duration: 0.35, ease: "easeOut" }}
//                 className="min-w-0 flex-[178]"
//               >
//                 <Image
//                   src="/darvaText.svg"
//                   alt="DARVA"
//                   width={178}
//                   height={24}
//                   unoptimized
//                   className="h-auto w-full"
//                 />
//               </motion.div>
// 
//               <motion.span
//                 role="status"
//                 className="flex min-w-0 flex-[140] items-center gap-1 whitespace-nowrap text-[clamp(14px,1.25rem,18px)] font-semibold italic leading-10 text-[#292929]"
//                 initial={{ opacity: 0, y: 8 }}
//                 animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 8 }}
//                 transition={{ duration: 0.35, ease: "easeOut" }}
//               >
//                 <span className="relative inline-flex h-[1em] w-[2.6em] flex-none items-center justify-center overflow-hidden text-center">
//                   <AnimatePresence mode="wait" initial={false}>
//                     <motion.span
//                       key={word}
//                       className="absolute inset-0 flex items-center justify-center whitespace-nowrap"
//                       initial={{ opacity: 0, y: "100%" }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: "-100%" }}
//                       transition={{ duration: 0.5, ease: "easeInOut" }}
//                     >
//                       {word}
//                     </motion.span>
//                   </AnimatePresence>
//                 </span>
//                 <span>Logistics</span>
//               </motion.span>
//             </div>
// 
//             <motion.div
//               className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e5e5e5]"
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.25, ease: "easeOut" }}
//               aria-hidden="true"
//             >
//               {isProgressing && (
//                 <motion.div
//                   className="h-full rounded-full bg-gradient-to-r from-[#59c6d3] to-[#18a9b5]"
//                   initial={{ width: "0%" }}
//                   animate={{ width: "100%" }}
//                   transition={{ duration: 3.6, ease: "easeInOut" }}
//                   onAnimationComplete={() => {
//                     sessionStorage.setItem(PRELOADER_STORAGE_KEY, "true");
//                     setIsVisible(false);
//                   }}
//                 />
//               )}
//             </motion.div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>,
//     document.body,
//   );
// }
// 
// // Breakpoints used here: base <720px, min-[45rem] >=720px, and xl >=1280px.
// function DashboardPreview({ shouldAnimate }: { shouldAnimate: boolean }) {
//   const reduceMotion = useReducedMotion();
// 
//   return (
//     // At 720px the mockups move into the second grid column.
//     <div
//       className={[
//         // Base (<720px)
//         "relative mx-auto w-full max-w-[870px]",
//         // min-[45rem] (>=720px)
//         "min-[45rem]:left-[clamp(0px,calc(164px_-_12.5vw),69px)] min-[45rem]:mt-5 min-[45rem]:min-w-0 min-[45rem]:mx-0 min-[45rem]:w-max min-[45rem]:max-w-none",
//         // xl (>=1280px)
//         "xl:mt-9",
// 
//       ].join(" ")}
//     >
//       <div className="flex items-start gap-4">
//         <motion.div
//           className="order-1 hidden min-[45rem]:block"
//           initial={{ opacity: 0, x: 70 }}
//           animate={shouldAnimate ? { opacity: 1, x: 0 } : { opacity: 0, x: 70 }}
//           transition={entranceTransition(reduceMotion, 1.55, 0.55)}
//         >
//           <Image
//             src="/HomeMobile.svg"
//             alt="DARVA driver mobile app"
//             width={272}
//             height={514}
//             unoptimized
//             className="!h-[500px] w-auto !max-w-none drop-shadow-[0_8px_12px_rgba(156,163,175,0.8)]"
//             
//           />
//         </motion.div>
//         <motion.div
//           className="order-2 block w-full min-[45rem]:w-auto"
//           initial={{ opacity: 0, x: 70 }}
//           animate={shouldAnimate ? { opacity: 1, x: 0 } : { opacity: 0, x: 70 }}
//           transition={entranceTransition(reduceMotion, 2.15, 0.55)}
//         >
//           <Image
//             src="/HomeDesktop.svg"
//             alt="DARVA logistics dashboard"
//             width={599}
//             height={513}
//             unoptimized
//             className={[
//               // Base (<720px)
//               "block h-auto w-full",
//               // min-[45rem] (>=720px)
//               "min-[45rem]:!h-[500px] min-[45rem]:w-auto min-[45rem]:!max-w-none",
//               "drop-shadow-[0_8px_12px_rgba(156,163,175,0.8)]",
//             ].join(" ")}
//           />
//         </motion.div>
//       </div>
//     </div>
//   );
// }
// 
// export default function Hero() {
//   const reduceMotion = useReducedMotion();
//   const [preloaderComplete, setPreloaderComplete] = useState(false);
//   const handlePreloaderComplete = useCallback(() => {
//     setPreloaderComplete(true);
//   }, []);
// 
//   return (
//     <section className="relative isolate overflow-hidden bg-white">
//       <FirstVisitPreloader onComplete={handlePreloaderComplete} />
//       {/* Gradient background is hidden below 720px and appears from min-[45rem]. */}
//       <motion.div
//         aria-hidden="true"
//         className={[
//           // Base (<720px)
//           "pointer-events-none absolute left-[calc(50%+8px)] top-0 hidden h-[660px] w-[560px] bg-gradient-to-b from-primary/85 via-primary/65 to-transparent",
//           // min-[45rem] (>=720px)
//           "min-[45rem]:block",
//           
//         ].join(" ")}
//         initial={{ opacity: 0, y: -48 }}
//         animate={
//           preloaderComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: -48 }
//         }
//         transition={entranceTransition(reduceMotion, 3.35, 0.9)}
//       />
//       <Container className="relative">
//         {/* Single column below 720px; switches to two columns at 720px. */}
//         <div
//           className={[
//             // Base (<720px)
//             "grid items-center gap-y-8",
//             // min-[45rem] (>=720px)
//             "min-[45rem]:grid-cols-[0.85fr_1.15fr] min-[45rem]:gap-x-8",
//             
//             "min-h-[660px]"
//           ].join(" ")}
//         >
// 
//           {/* Content */}
//           {/* Base styles apply below 720px; min-[45rem] adjusts 720px+, and xl refines 1280px+. */}
//           <div
//             className={[
//               // Base (<720px)
//               "relative z-20 flex min-h-[530px] flex-col items-start justify-center py-12",
//               // min-[45rem] (>=720px)
//               "min-[45rem]:-top-32 min-[45rem]:left-[clamp(0px,calc(164px_-_12.5vw),69px)] min-[45rem]:min-h-[570px] min-[45rem]:py-16",
//               // xl (>=1280px)
//               "xl:-top-8 xl:pl-7 xl:w-[450px]",
//               
// 
//               
//             ].join(" ")}
//           >
//             <motion.p
//               className={[
//                 // Base (<720px)
//                 "text-sm font-light italic text-gray-600",
//                 // min-[45rem] (>=720px)
//                 "min-[45rem]:text-xs",
//                 // xl (>=1280px)
//                 "xl:text-xl",
//               ].join(" ")}
//               initial={{ opacity: 0, y: 8 }}
//               animate={
//                 preloaderComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
//               }
//               transition={entranceTransition(reduceMotion, 0, 0.4)}
//             >
//               To Logistics from Logistics
//             </motion.p>
// 
//             <motion.h1
//               className={[
//                 // Base (<720px)
//                 "mt-2 text-5xl font-bold leading-[1.08] tracking-tight text-gray-900",
//                 // min-[45rem] (>=720px)
//                 "min-[45rem]:mt-0 min-[45rem]:text-[42px]",
//                 // xl (>=1280px)
//                 "xl:mt-2 xl:max-w-[450px] xl:text-[48px]",
//               ].join(" ")}
//               initial={{ opacity: 0, y: 8 }}
//               animate={
//                 preloaderComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
//               }
//               transition={entranceTransition(reduceMotion, 0.45, 0.5)}
//             >
//               Structure your logistics operation in one place
//             </motion.h1>
// 
//             <motion.p
//               className={[
//                 // Base (<720px)
//                 "mt-2 max-w-[50px] text-sm leading-6 text-muted",
//                 // min-[45rem] (>=720px)
//                 "min-[45rem]:mt-2 min-[45rem]:max-w-[250px] min-[45rem]:text-[10px] min-[45rem]:leading-4",
//                 // xl (>=1280px)
//                 "xl:mt-2 xl:max-w-[450px] xl:text-sm xl:leading-6",
//               ].join(" ")}
//               initial={{ opacity: 0, y: 8 }}
//               animate={
//                 preloaderComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
//               }
//               transition={entranceTransition(reduceMotion, 1, 0.45)}
//             >
//               Manage with less operational effort. A solution
//               designed for companies that want to scale safely.
//             </motion.p>
// 
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={
//                 preloaderComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
//               }
//               transition={entranceTransition(reduceMotion, 2.8, 0.45)}
//             >
//               <Button
//                 href="#contact"
//                 className={[
//                   // Base (<720px)
//                   "mt-7",
//                   // min-[45rem] (>=720px)
//                   "min-[45rem]:mt-1 min-[45rem]:min-w-0 min-[45rem]:px-3 min-[45rem]:py-1 min-[45rem]:text-[10px]",
//                   // xl (>=1280px)
//                   "xl:mt-7 xl:px-4 xl:py-2 xl:text-[14px]",
//                 ].join(" ")}
//               >
//                 Get Started
//                 <ArrowUpRight size={15} className="ml-2" />
//               </Button>
//             </motion.div>
//           </div>
//           <DashboardPreview shouldAnimate={preloaderComplete} />
//         </div>
//       </Container>
//     </section>
//   );
// }
// 
export default function Hero() {
  const [videoEnded, setVideoEnded] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const revealHeroContent = () => setVideoEnded(true);
    window.addEventListener("hero-video-ended", revealHeroContent);
    return () =>
      window.removeEventListener("hero-video-ended", revealHeroContent);
  }, []);

  return (
    <>
    <section className="relative isolate h-[100svh] w-full overflow-hidden bg-black">
      <video
        id="hero-background-video"
        aria-hidden="true"
        autoPlay
        muted
        playsInline
        preload="auto"
        className={[
          "absolute inset-0 h-full w-full object-cover object-center",
          // Telas estreitas/retrato (mobile e tablet em pé): o vídeo é 16:9 e o
          // "cover" cortaria tablet, notebook e celular. Mostramos o quadro
          // inteiro, um pouco acima do centro, deixando espaço para o texto.
          "[@media(max-aspect-ratio:4/3)]:inset-auto [@media(max-aspect-ratio:4/3)]:left-0 [@media(max-aspect-ratio:4/3)]:top-[38%] [@media(max-aspect-ratio:4/3)]:-translate-y-1/2",
          "[@media(max-aspect-ratio:4/3)]:aspect-video [@media(max-aspect-ratio:4/3)]:h-auto",
          // Esfuma topo e base do quadro para fundir com o fundo preto.
          "[@media(max-aspect-ratio:4/3)]:[mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_80%,transparent)]",
        ].join(" ")}
        onEnded={() => window.dispatchEvent(new Event("hero-video-ended"))}
      >
        <source src="/heroDesk-1440.mp4" type="video/mp4" />
      </video>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 80 }}
        animate={
          videoEnded ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }
        }
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          delay: videoEnded && !reduceMotion ? 0.9 : 0,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[82%] bg-linear-to-t from-[#0A2427]/95 via-[#58BAC5]/30 to-transparent"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(2.5rem,18vh,10rem)] z-20 mx-auto w-full max-w-[1128px] px-6">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={
            videoEnded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: videoEnded && !reduceMotion ? 2.1 : 0,
            ease: "easeOut",
          }}
          className="font-display text-3xl font-normal leading-tight text-white sm:text-6xl [@media(max-height:500px)]:text-4xl"
        >
          From Logistics To Logistics
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={
            videoEnded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: videoEnded && !reduceMotion ? 2.35 : 0,
            ease: "easeOut",
          }}
          className="mt-1 text-base text-white/90 sm:text-lg"
        >
          Manage your team, fleet and beyond. All in one place
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            videoEnded ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: videoEnded && !reduceMotion ? 2.6 : 0,
            ease: "easeOut",
          }}
          className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <Button
            onClick={() => setIsDemoModalOpen(true)}
            className="!min-w-[132px] !rounded-lg !px-6 !py-2.5 max-sm:!w-full"
          >
            Book a Free Demo
          </Button>
          <Link
            href="/solutions"
            className="ui-button inline-flex min-w-[132px] items-center justify-center rounded-lg max-sm:w-full bg-white/90 px-6 py-2.5 text-sm font-semibold text-[#292929] transition-colors hover:bg-white"
          >
            Explore Solutions
          </Link>
        </motion.div>
        
      </div>
    </section>
    <BookDemoModal
      isOpen={isDemoModalOpen}
      onClose={() => setIsDemoModalOpen(false)}
    />
    </>
  );
}