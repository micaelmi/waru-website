import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
import type { Metadata } from "next";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contato | Waru Piracaia",
  description:
    "Entre em contato conosco para tirar suas dúvidas e fazer sua reserva.",
};

export default function Contact() {
  return (
    <main className="bg-stone-300 max-w-full">
      <Menu />
      <div>
        <img
          src="/dome-4.png"
          alt="Domos do Waru"
          className="lg:block hidden w-full max-h-[50vh]"
        />
        <img
          src="/dome-4-mobile.png"
          alt="Domos do Waru"
          className="lg:hidden w-full max-h-[70vh]"
        />
      </div>
      <div className="flex lg:flex-row flex-col justify-center lg:justify-between items-center lg:items-stretch gap-8 lg:gap-16 mx-auto p-8 lg:p-16s max-w-screen-xl">
        <div className="flex flex-col justify-center items-center gap-16 bg-white p-20 rounded-3xl lg:w-1/2 text-center">
          <h1 className="text-3xl text-gray-700">
            <span className="font-bold text-[#FF7977]">
              Reservas e consultas
            </span>{" "}
            sobre hospedagem são feitas através do Airbnb
          </h1>
          <Image
            src="/airbnb-logo.png"
            alt="Logo airbnb"
            width={160}
            height={179}
          />
        </div>
        <div className="flex flex-col justify-center items-center gap-8 bg-white p-12 rounded-3xl lg:w-1/2 text-center">
          <Image
            src="/waru-full-logo.svg"
            alt="Logo Waru"
            width={167}
            height={173}
          />
          <p className="text-gray-700 text-lg">
            Se tiver alguma dúvida, sugestão ou simplesmente quiser saber mais
            sobre o Waru, é só nos enviar uma mensagem. Estamos aqui para ajudar
            a tornar sua experiência inesquecível. Vamos conversar?
          </p>
          <Image
            src="/whatsapp-icon.png"
            alt="Ícone whatsapp"
            width={49}
            height={49}
          />
          <p className="text-gray-700 text-lg">
            11 99629-3050 <br />
            renato@waru.com.br
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center lg:items-start gap-8 bg-white lg:mx-4 xl:mx-auto mb-20 lg:p-10 pt-10 lg:rounded-3xl max-w-screen-xl">
        <h2 className="font-cursive text-5xl text-red-600">Acomodações</h2>
        <p className="px-12 lg:px-0 max-w-[572px] lg:max-w-full font-medium text-lg text-zinc-600">
          Oferecemos duas acomodações exclusivas, cada uma projetada para
          proporcionar conforto e tranquilidade em meio à natureza.
        </p>
        <div className="flex lg:flex-row flex-col gap-8 mt-4 max-w-[572px] lg:max-w-full">
          <div className="flex flex-col gap-8 lg:max-w-[50%]">
            <Image
              src="/bed-dome-1.png"
              alt="Cama domo 1"
              width={572}
              height={322}
              priority={true}
              className="lg:block hidden"
            />
            <Image
              src="/bed-dome-1-flat.png"
              alt="Cama domo 1"
              width={572}
              height={322}
              priority={true}
              className="lg:hidden"
            />
            <p className="z-10 lg:hidden -mt-20 ml-8 text-3xl text-white">
              Domo 1
            </p>
            <p className="lg:block hidden text-3xl text-red-700">Domo 1</p>
            <p className="mx-9 lg:mx-0 max-w-[572px] text-xl text-zinc-600">
              Equipado com uma cama de casal, ideal para casais que buscam um
              refúgio romântico e sereno. Desfrute de uma estadia única e
              personalizada, onde cada detalhe foi pensado para garantir seu
              bem-estar e conexão.
            </p>
            <Link
              href="https://airbnb.com/h/waru"
              target="_blank"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-[#B75151] hover:bg-red-900 w-fit font-semibold text-zinc-50 uppercase flex gap-2 justify-center items-center self-center lg:self-auto"
              )}
            >
              <img
                src="airbnb-icon.svg"
                alt="Airbnb logo"
                className="w-[24px]"
              />
              Reservar domo 1
            </Link>
          </div>
          <div className="flex flex-col gap-8">
            <Image
              src="/bed-dome-2.png"
              alt="Cama domo 2"
              width={572}
              height={322}
              priority={true}
              className="lg:block hidden"
            />
            <Image
              src="/bed-dome-2-flat.png"
              alt="Cama domo 2"
              width={572}
              height={322}
              priority={true}
              className="lg:hidden mt-12"
            />
            <p className="z-10 lg:hidden -mt-20 mb-10 text-3xl text-white">
              Domo 2
            </p>
            <p className="lg:block hidden text-3xl text-red-700">Domo 2</p>

            <p className="mx-9 lg:mx-0 max-w-[549px] text-xl text-zinc-600">
              Versátil e espaçoso, possui duas camas de solteiro que podem ser
              unidas para formar uma cama de casal, além de uma caminha
              adicional, acomodando confortavelmente até três pessoas.
            </p>
            <Link
              href="https://airbnb.com/h/waru2"
              target="_blank"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-[#B75151] hover:bg-red-900 w-fit font-semibold text-zinc-50 uppercase flex gap-2 justify-center items-center self-center lg:self-auto mb-16 lg:mb-0"
              )}
            >
              <img
                src="airbnb-icon.svg"
                alt="Airbnb logo"
                className="w-[24px]"
              />
              Reservar domo 2
            </Link>
          </div>
        </div>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4354.578682825727!2d-46.32311522468516!3d-23.059035779148182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cea3eb9d95824b%3A0xaae04454bdd2f9d1!2sWaru%20Piracaia!5e1!3m2!1spt-BR!2sbr!4v1723410125447!5m2!1spt-BR!2sbr"
        loading="lazy"
        className="mt-20 w-full h-96"
      ></iframe>
      <Footer />
      <BackToTop />
    </main>
  );
}
