"use client";

import BookDemoModal from "@/src/components/sections/BookDemoModal";
import Button from "@/src/components/ui/Button";
import { useState } from "react";

// Botão "Book a Free Demo" igual ao da home: abre o formulário de demo.
export default function DemoButton({
  className = "",
  variant = "primary",
  label = "Book a Free Demo",
}: {
  className?: string;
  variant?: "primary" | "dark"; // "dark": botão escuro (para fundos azuis)
  label?: string; // texto do botão
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        onClick={() => setOpen(true)}
        className={`!min-w-[132px] !rounded-lg !px-6 !py-2.5 max-sm:!w-full ${className}`}
      >
        {label}
      </Button>
      <BookDemoModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
