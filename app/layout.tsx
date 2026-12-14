
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // Itálico real (em vez de sintetizado) para a seção "What is DARVA?".
  style: ["normal", "italic"],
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
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
