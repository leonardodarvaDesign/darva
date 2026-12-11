
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  href,
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const styles = `
    ui-button
    inline-flex items-center justify-center
    rounded-md bg-primary px-4 py-2 max-h-[40px]
    text-sm font-semibold text-white
    transition-all duration-200
    hover:bg-primary-dark hover:shadow-md hover:scale-[1.05] hover:shadow-primary/60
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
