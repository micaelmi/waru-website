import Image from "next/image";

export function Footer() {
  return (
    <footer className="flex justify-center bg-stone-500 w-full">
      <Image
        src="/white-logo.svg"
        alt="Logo Waru Piracaia"
        width={165}
        height={58}
        priority={true}
        className="py-14"
      />
    </footer>
  );
}
