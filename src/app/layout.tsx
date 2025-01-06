import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Corinthia as Cursive, Inter as FontSans } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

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
  other: {
    keywords:
      "Waru Piracaia, Piracaia, domos, domos geodésicos, domos piracaia, pousada piracaia, refúgio, tranquilidade, natureza, turismo, acomodações, represa, lago, ofurô, hospedagem, airbnb",
    author: "Micael Inácio e Renato Inácio",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Waru Piracaia",
    description:
      "Descubra um Refúgio de Tranquilidade e Conexão com a Natureza",
    url: "https://warupiracaia.com.br",
    siteName: "Waru Piracaia",
    images: [
      {
        url: "https://warupiracaia.com.br/open-graph.png",
        width: 1200,
        height: 630,
        alt: "Imagem de Waru Piracaia",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Waru Piracaia",
    description:
      "Descubra um Refúgio de Tranquilidade e Conexão com a Natureza",
    images: [
      "https://warupiracaia.com.br/twitter-1200x628.png",
      "https://warupiracaia.com.br/twitter-120x120.png",
    ],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <GoogleTagManager gtmId="GTM-W92496LK" />
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          cursive.variable,
          fontSans.variable
        )}
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
      <GoogleAnalytics gaId="G-DQNFNVZJGG" />
    </html>
  );
}
