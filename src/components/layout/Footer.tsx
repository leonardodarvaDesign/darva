import Image from "next/image";
import Link from "next/link";
import Container from "@/src/components/ui/Container";

const footerColumns = [
  {
    heading: "Solutions",
    links: ["Recruitment", "Workforce", "Fleet", "Finance"],
  },
  {
    heading: "Company",
    links: ["About Us", "Contact", "Careers"],
  },
  {
    heading: "Links",
    links: ["FAQs", "Get Started", "Login"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#f7f9f9] pt-12 text-foreground">
      <Container>
        <div className="grid gap-10 border-b border-border pb-10 sm:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" aria-label="Darva home" className="inline-flex">
              <Image
                src="/darva-vector-02.svg"
                alt="DARVA"
                width={138}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              The operating system for modern logistics.
            </p>
          </div>
          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-sm font-semibold">{column.heading}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href={
                        link === "FAQs"
                          ? "#faq"
                          : link === "Contact" || link === "Get Started"
                            ? "#contact"
                            : "#solutions"
                      }
                      className="text-sm text-muted transition hover:text-primary-dark"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2025 DARVA. All rights reserved.</span>
          <span>Developed by DARVA</span>
          <div className="flex gap-5">
            <a href="#terms" className="hover:text-primary-dark">
              Terms and Conditions
            </a>
            <a href="#privacy" className="hover:text-primary-dark">
              Privacy Policy
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
