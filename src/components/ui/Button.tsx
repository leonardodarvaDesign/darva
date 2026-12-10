
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
}

export default function Button({
  children,
  href,
  className = "",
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
      <a href={href} className={styles} style={{ color: "white" }}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} style={{ color: "white" }}>
      {children}
    </button>
  );
}
