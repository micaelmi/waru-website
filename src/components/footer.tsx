import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="flex flex-col justify-center items-center bg-[#4E4E4E] pb-8 w-full">
      <Image
        src="/logo-edge.svg"
        alt="Logo Waru Piracaia"
        width={63}
        height={63}
        priority={true}
        className="py-8"
      />
      <div className="flex lg:flex-row flex-col justify-center items-center gap-2 lg:gap-10 text-center">
        <Link href="/" className="font-light text-white hover:underline">
          Home
        </Link>
        <Link
          href="/accommodations"
          className="font-light text-white hover:underline"
        >
          Acomodações
        </Link>
        <Link href="/place" className="font-light text-white hover:underline">
          O Espaço
        </Link>
        <Link
          href="/piracaia"
          className="font-light text-white hover:underline"
        >
          Piracaia
        </Link>
        <Link href="/contact" className="font-light text-white hover:underline">
          Contato
        </Link>
      </div>
    </footer>
  );
}
