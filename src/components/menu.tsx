import Image from "next/image";
import Link from "next/link";

export function Menu() {
  return (
    <header className="absolute w-full z-10">
      <div className="max-w-7xl mx-auto mt-4 flex justify-between items-center">
        <div className="">
          <Image
            src="/white-logo.svg"
            alt="Logo Waru Piracaia"
            width={165}
            height={58}
            priority={true}
          />
        </div>
        <nav className="hidden lg:flex items-center justify-center gap-8 text-lg font-medium text-zinc-200">
          <Link
            className="hover:underline underline-offset-2 hover:text-zinc-50 transition-opacity"
            href="#"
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
            href="#"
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
      </div>
    </header>
  );
}
