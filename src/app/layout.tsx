import type { Metadata } from "next";
import { Inter as FontSans, Corinthia as Cursive } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const cursive = Cursive({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cursive",
});

export const metadata: Metadata = {
  title: "Waru Piracaia",
  description: "Descubra um Refúgio de Tranquilidade e Conexão com a Natureza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          cursive.variable,
          fontSans.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
