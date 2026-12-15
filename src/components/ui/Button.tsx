
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  /**
   * "primary" (padrão): botão azul.
   * "dark": botão escuro (#0B1D1F) — use em seções com fundo na cor primária,
   * onde o botão azul se perderia no fundo.
   */
  variant?: "primary" | "dark";
}

const VARIANTS = {
  primary: "bg-primary hover:bg-primary-dark hover:shadow-primary/60",
  dark: "bg-[#0B1D1F] hover:bg-[#16353a] hover:shadow-[#0B1D1F]/40",
};

export default function Button({
  children,
  href,
  className = "",
  onClick,
  type = "button",
  variant = "primary",
}: ButtonProps) {
  const styles = `
    ui-button
    inline-flex items-center justify-center
    rounded-md px-4 py-2 max-h-[40px]
    text-sm font-semibold text-white
    transition-all duration-200
    hover:shadow-md hover:scale-[1.05]
    ${VARIANTS[variant]}
    ${className}
  `;

  if (href) {
    return (
      <a href={href} className={styles} onClick={onClick} style={{ color: "white" }}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles} style={{ color: "white" }}>
      {children}
    </button>
  );
}
