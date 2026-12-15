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
import Button from "@/src/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

export default function Header() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const revealHeader = () => setIsVisible(true);
    window.addEventListener("hero-video-ended", revealHeader);
    return () => window.removeEventListener("hero-video-ended", revealHeader);
  }, []);

  return (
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
            className="h-auto w-[clamp(170px,10vw,240px)]"
          
          />
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2 lg:gap-5">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="ui-button hidden rounded-md px-2 py-2 text-sm font-regular text-white/75 transition-colors hover:text-white md:inline-flex lg:px-3"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#login"
            className="ui-button hidden rounded-md px-2 py-2 text-sm font-Regular text-white/75 transition-colors hover:text-white md:inline-flex lg:px-3 hover:bg-white/10"
          >
            Login
          </a>
          <Button
            href="#contact"
            className="!max-h-none !min-h-8 !rounded-xl !px-3 !text-sm sm:!min-h-8 sm:!px-5 sm:!text-sm lg:!px-7"
          >
            See Plans
          </Button>
        </nav>
      </div>
    </motion.header>
  );
}