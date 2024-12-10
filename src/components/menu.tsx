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
    <header className="z-10 absolute w-full">
      <div className="flex justify-between items-center mx-4 xl:mx-auto mt-4 max-w-7xl">
        <Image
          src="/white-logo.svg"
          alt="Logo Waru Piracaia"
          width={165}
          height={58}
          priority={true}
        />
        <Sheet>
          <SheetTrigger className="lg:hidden text-4xl text-white">
            <List />
          </SheetTrigger>
          <SheetContent
            side="top"
            className="flex justify-center items-center bg-zinc-950 h-screen text-slate-50"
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
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="/"
      >
        Home
      </Link>
      {/* <Link
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="#"
      >
        Sobre nós
      </Link> */}
      <Link
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="/accommodations"
      >
        Acomodações
      </Link>
      <Link
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="/place"
      >
        O Espaço
      </Link>
      <Link
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="/piracaia"
      >
        Piracaia
      </Link>
      <Link
        className="hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="/contact"
      >
        Contato
      </Link>
      <Link
        className="hidden hover:text-zinc-50 underline-offset-2 hover:underline transition-opacity"
        href="#"
      >
        EN
      </Link>
    </nav>
  );
}
