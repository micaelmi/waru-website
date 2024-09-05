import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Piracaia | Waru Piracaia",
  description: "Conheça algumas atrações e restaurantes da cidade Piracaia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
