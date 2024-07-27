"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { List } from "@phosphor-icons/react";

export function Menu() {
  return (
    <header className="absolute w-full z-10">
      <div className="max-w-7xl mx-4 xl:mx-auto mt-4 flex justify-between items-center">
        <Image
          src="/white-logo.svg"
          alt="Logo Waru Piracaia"
          width={165}
          height={58}
          priority={true}
        />
        <Sheet>
          <SheetTrigger className="lg:hidden text-white text-4xl">
            <List />
          </SheetTrigger>
          <SheetContent
            side="top"
            className="bg-zinc-950 text-slate-50 h-screen flex items-center justify-center"
          >
            <SheetHeader>
              <SheetTitle className="hidden">Menu</SheetTitle>
              <MenuLinks style="flex flex-col items-center justify-center gap-8 text-lg font-medium text-zinc-200" />
            </SheetHeader>
          </SheetContent>
        </Sheet>

        <MenuLinks style="hidden lg:flex items-center justify-center gap-8 text-lg font-medium text-zinc-200" />
      </div>
    </header>
  );
}

function MenuLinks({ style }: { style: string }) {
  return (
    <nav className={style}>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="/"
      >
        Home
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="#"
      >
        Sobre nós
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="/accommodations"
      >
        Acomodações
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="#"
      >
        O Espaço
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="#"
      >
        Piracaia
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="#"
      >
        Contato
      </Link>
      <Link
        className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
        href="#"
      >
        EN
      </Link>
    </nav>
  );
}
