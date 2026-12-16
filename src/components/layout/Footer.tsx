import Image from "next/image";
import Link from "next/link";
import Container from "@/src/components/ui/Container";

// ============================================================================
//  TEXTOS E LINKS — edite o que está entre aspas.
//  Troque o "#" de cada `href` pelo endereço certo quando tiver.
// ============================================================================

const DESCRICAO =
  "Manage with less operational effort. A solution designed for companies that want to scale safely.";

const COLUNAS = [
  {
    titulo: "Solutions",
    links: [
      { label: "Recruitment", href: "/web" },
      { label: "Workforce", href: "/web" },
      { label: "Fleet", href: "/web" },
      { label: "Finance", href: "/web" },
    ],
  },
  {
    titulo: "Company",
    links: [
      { label: "Blog", href: "#" },
      { label: "Events", href: "#" },
      { label: "About", href: "/#about" },
      { label: "Careers", href: "#" },
    ],
  },
];

const REDES_SOCIAIS = {
  linkedin: "#",
  facebook: "#",
  instagram: "#",
  x: "#",
};

// Ano mostrado em "2026. All rights reserved".
const ANO = "2026";

const LINKS_LEGAIS = [
  { label: "Terms and Conditions", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
];

// ============================================================================
//  Daqui para baixo é o código do rodapé — não precisa mexer.
// ============================================================================

// Ícones em public/icons/social/
const SOCIAL = [
  { name: "LinkedIn", href: REDES_SOCIAIS.linkedin, icon: "/icons/social/linkedin.svg" },
  { name: "Facebook", href: REDES_SOCIAIS.facebook, icon: "/icons/social/facebok.svg" },
  { name: "Instagram", href: REDES_SOCIAIS.instagram, icon: "/icons/social/insta.svg" },
  { name: "X", href: REDES_SOCIAIS.x, icon: "/icons/social/x.svg" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1D1F] pt-14 text-white sm:pt-16">
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <div className="flex flex-col gap-10 pb-10 lg:flex-row lg:justify-between lg:pb-12">
            {/* Logo + descrição */}
            <div className="max-w-[360px]">
              <Link href="/" aria-label="DARVA home" className="inline-flex">
                <Image
                  src="/darva-vector-02.svg"
                  alt="DARVA Smart Logistics"
                  width={239}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                {DESCRICAO}
              </p>
            </div>

            {/* Colunas */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 sm:gap-x-16">
              {COLUNAS.map((coluna) => (
                <nav key={coluna.titulo} aria-label={coluna.titulo}>
                  <h2 className="text-lg font-semibold">{coluna.titulo}</h2>
                  <ul className="mt-2 space-y-2">
                    {coluna.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="!p-0 text-[15px] !text-white/75 transition-colors hover:!text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <nav aria-label="Social media" className="col-span-2 sm:col-span-1">
                <h2 className="text-lg font-semibold">Links</h2>
                <ul className="mt-2.5 flex items-center gap-4">
                  {SOCIAL.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        aria-label={item.name}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block !p-0 opacity-85 transition-opacity hover:opacity-100"
                      >
                        <Image
                          src={item.icon}
                          alt=""
                          width={22}
                          height={22}
                          className="size-[22px]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Linha + rodapé inferior */}
          <div className="flex flex-wrap items-center justify-between border-t border-white/50 py-8 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <span className="text-white/85">{ANO}. All rights reserved</span>

            

            <div className="flex flex-wrap gap-x-9 gap-y-2 sm:justify-end">
              {LINKS_LEGAIS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="!p-0 font-medium !text-white transition-colors hover:!text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
