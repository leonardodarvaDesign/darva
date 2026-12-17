import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/src/components/ui/Container";

// ============================================================================
//  TEXTOS E LINKS — edite o que está entre aspas.
//  Troque o "#" de cada `href` pelo endereço certo quando tiver.
// ============================================================================

const DESCRICAO =
  "Manage with less operational effort. A solution designed for companies that want to scale safely.";

// Solutions: cada link abre a página Solutions com o modal do item aberto.
// O nome depois de "/solutions#" é a etiqueta do card em minúsculas.
// São mostrados em 2 colunas de 6.
const COLUNAS = [
  {
    titulo: "Solutions",
    links: [
      { label: "Recruitment", href: "/solutions#recruitment" },
      { label: "Workforce", href: "/solutions#workforce" },
      { label: "Schedule", href: "/solutions#schedule" },
      { label: "Fleet", href: "/solutions#fleet" },
      { label: "Finance", href: "/solutions#finance" },
      { label: "Compliance", href: "/solutions#compliance" },
      { label: "Maintenance", href: "/solutions#maintenance" },
      { label: "Inspections", href: "/solutions#inspections" },
      { label: "Documents", href: "/solutions#documents" },
      { label: "Training", href: "/solutions#training" },
      { label: "Operations", href: "/solutions#operations" },
      { label: "Communication", href: "/solutions#communication" },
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

// Links para /solutions#item usam <a> comum: assim, mesmo estando na própria
// página Solutions, o clique abre o modal do item.
function LinkRodape({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("/solutions#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

// Lista da coluna: "Solutions" vira 2 colunas de 6 itens.
const listaEmColunas = (titulo: string) =>
  titulo === "Solutions" ? "grid grid-flow-col grid-rows-6 gap-x-8" : "";

export default function Footer() {
  return (
    <footer className="bg-[#0B1D1F] pt-14 text-white sm:pt-16">
      <Container>
        <div className="mx-auto max-w-[1126px]">
          <div className="flex flex-col gap-8 pb-8 sm:gap-10 sm:pb-10 lg:flex-row lg:justify-between lg:pb-12">
            {/* Logo + descrição (centralizados no celular) */}
            <div className="max-sm:text-center sm:max-w-[360px]">
              <Link
                href="/"
                aria-label="DARVA home"
                className="inline-flex !p-0"
              >
                <Image
                  src="/darva-vector-02.svg"
                  alt="DARVA Smart Logistics"
                  width={239}
                  height={40}
                  className="h-10 w-auto max-sm:h-11"
                />
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                {DESCRICAO}
              </p>
            </div>

            {/* Celular: colunas em sanfona (a primeira começa aberta) */}
            <div className="space-y-6 sm:hidden">
              {COLUNAS.map((coluna, index) => (
                <details
                  key={coluna.titulo}
                  open={index === 0}
                  className="group rounded-lg border border-white/60"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-3 text-xl [&::-webkit-details-marker]:hidden">
                    {coluna.titulo}
                    <ChevronDown
                      aria-hidden="true"
                      size={22}
                      className="transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <nav aria-label={coluna.titulo} className="px-3 pb-3">
                    <ul className={listaEmColunas(coluna.titulo)}>
                      {coluna.links.map((link) => (
                        <li key={link.label}>
                          <LinkRodape
                            href={link.href}
                            className="flex min-h-11 items-center !px-2 !py-0 text-[15px] !text-white/75 transition-colors hover:!text-primary"
                          >
                            {link.label}
                          </LinkRodape>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </details>
              ))}
            </div>

            {/* Celular: redes sociais */}
            <nav
              aria-label="Social media"
              className="border-t border-white/50 pt-6 sm:hidden"
            >
              <h2 className="text-lg font-semibold">Links</h2>
              <ul className="mt-2 flex items-center justify-between">
                {SOCIAL.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      aria-label={item.name}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="grid size-12 place-items-center !p-0 opacity-90 transition-opacity hover:opacity-100"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={32}
                        height={32}
                        className="size-8"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Tablet e desktop: colunas */}
            <div className="hidden gap-x-12 gap-y-10 sm:grid sm:grid-cols-[auto_auto_auto] lg:gap-x-16">
              {COLUNAS.map((coluna) => (
                <nav key={coluna.titulo} aria-label={coluna.titulo}>
                  <h2 className="text-lg font-semibold">{coluna.titulo}</h2>
                  <ul
                    className={`mt-2 ${listaEmColunas(coluna.titulo) || "grid"} gap-y-2`}
                  >
                    {coluna.links.map((link) => (
                      <li key={link.label}>
                        <LinkRodape
                          href={link.href}
                          className="!p-0 text-[15px] !text-white/75 transition-colors hover:!text-primary"
                        >
                          {link.label}
                        </LinkRodape>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <nav aria-label="Social media">
                <h2 className="text-lg font-semibold">Follow Us</h2>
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
          <div className="flex flex-wrap items-center justify-between border-t border-white/50 py-8 text-sm max-sm:flex-col max-sm:gap-4 max-sm:py-6">
            <span className="text-white/85">{ANO}. All rights reserved</span>

            <div className="flex flex-wrap gap-x-9 gap-y-2 max-sm:w-full max-sm:justify-between max-sm:gap-x-4 sm:justify-end">
              {LINKS_LEGAIS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-flex min-h-8 items-center !p-0 font-medium !text-white transition-colors hover:!text-primary max-sm:min-h-11 max-sm:px-3"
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
