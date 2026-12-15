
import type { Metadata } from "next";
import { Momo_Trust_Display, Stack_Sans_Text } from "next/font/google";
import "./globals.css";

// Fonte do texto do site inteiro (a mesma usada pela MEVA).
const stackSansText = Stack_Sans_Text({
  variable: "--font-stack-sans",
  subsets: ["latin"],
});

// Fonte dos títulos grandes (classe `font-display`). Só existe no peso 400.
const momoTrustDisplay = Momo_Trust_Display({
  variable: "--font-momo-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "DARVA | Smart Logistics",
  description:
    "Manage your logistics operation in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${stackSansText.variable} ${momoTrustDisplay.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
