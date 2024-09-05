import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acomodações | Waru Piracaia",
  description:
    "Descubra um Refúgio de Tranquilidade e Conexão com a Natureza. Conheça nossas acomodações e faça sua reserva.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
