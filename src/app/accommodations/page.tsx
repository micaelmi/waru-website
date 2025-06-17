import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { IconCard } from "@/components/icon-card";
import { Menu } from "@/components/menu";
import { MyCarousel } from "@/components/my-carousel";
import { Top1Card } from "@/components/top-1-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckoutButton } from "@/modules/stripe/checkout-button";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acomodações | Waru Piracaia",
  description:
    "Descubra um Refúgio de Tranquilidade e Conexão com a Natureza. Conheça nossas acomodações e faça sua reserva.",
};

export default function Accommodations() {
  const carouselImages = ["bg-home-3.png", "bg-home-2.png", "bg-home-1.png"];
  const carouselMobileImages = [
    "bg-home-3-mobile.png",
    "bg-home-2-mobile.png",
    "bg-home-1-mobile.png",
  ];
  return (
    <main className="bg-stone-300 max-w-full">
      <Menu />
      <MyCarousel
        carouselImages={carouselImages}
        darker={true}
        className="hidden md:flex max-h-[90vh]"
      />

      <MyCarousel
        carouselImages={carouselMobileImages}
        darker={true}
        className="md:hidden max-h-[90vh]"
      />

      {/* DOMES DESCRIPTION AND CTA */}
      <div className="flex xl:flex-row flex-col justify-center items-center gap-8 mx-8 xl:mx-auto py-16 xl:max-w-screen-xl">
        <Image
          src="/dome-2.png"
          alt="Domo visto de fora"
          width={777}
          height={536}
          priority={true}
          className="hidden lg:block"
        />
        <div className="flex md:flex-row flex-col xl:flex-col gap-12 xl:py-12 max-w-[700px] xl:max-w-[500px]">
          <div className="space-y-4">
            <h1 className="font-cursive text-red-700 text-5xl">
              Exclusividade e Tranquilidade
            </h1>
            <p className="text-zinc-600 text-lg">
              Com apenas dois domos disponíveis, sua estadia será marcada pela
              tranquilidade, longe do agito e da aglomeração. Ideal para relaxar
              e renovar as energias.
            </p>
          </div>
          <div className="flex flex-col items-center lg:items-start gap-6 lg:gap-12">
            <Top1Card />
            <div className="flex flex-wrap gap-4">
              <CheckoutButton />
              <Link
                href="accommodations#dome-options"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "bg-[#B75151] hover:bg-red-700 font-semibold text-zinc-50 uppercase"
                )}
              >
                Reserva com AirBnB
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ICONS */}
      <div className="flex flex-wrap justify-center gap-2 bg-white px-4 py-12 text-red-500">
        <IconCard
          src="/wifi-icon.svg"
          alt="Wi-fi"
          width={42}
          height={32}
          label="Wi-fi"
        />

        <IconCard
          src="/air-conditioning-icon.svg"
          alt="Ar condicionado"
          width={63}
          height={27}
          label="Ar condicionado"
        />

        <IconCard
          src="/ofuro-icon.svg"
          alt="Ofurô"
          width={50}
          height={42}
          label="Ofurô"
        />

        <IconCard
          src="/breakfast-icon.svg"
          alt="Café da manhã"
          width={50}
          height={42}
          label="Café da manhã"
        />

        <IconCard
          src="/tv-icon.svg"
          alt="Smart TV"
          width={63}
          height={37}
          label="Smart TV"
        />

        <IconCard
          src="/blanket-icon.svg"
          alt="Roupa de cama"
          width={48}
          height={38}
          label="Roupa de cama"
        />

        <IconCard
          src="/towel-icon.svg"
          alt="Toalhas"
          width={46}
          height={45}
          label="Toalhas"
        />

        <IconCard
          src="/dryer-icon.svg"
          alt="Secador"
          width={39}
          height={40}
          label="Secador"
        />
      </div>

      {/* INSIDE THE DOMES */}
      <div className="flex flex-col items-center lg:my-10 mt-10">
        <Image
          src="/sliced-logo.png"
          alt="Detalhe logo"
          width={250}
          height={97}
          priority={true}
          className="hidden lg:block"
        />
        <div className="flex flex-col justify-center lg:gap-8 lg:bg-[#C0B4A1]/80 xl:mx-auto lg:p-14 rounded-3xl max-w-screen-xl">
          <h2 className="mb-8 lg:mb-0 font-cursive text-red-600 text-5xl lg:text-left text-center">
            O Interior
          </h2>
          <div className="flex xl:flex-row flex-col justify-center items-center gap-8">
            <Image
              src="/inside-1.png"
              alt="Interior 1"
              width={820}
              height={461}
              priority={true}
              className="hidden lg:block"
            />
            <div className="lg:hidden h-full">
              <Image
                src="/inside-1-flat.png"
                alt="Interior 1"
                width={441}
                height={248}
                priority={true}
              />
              <p className="mx-4 mt-8 mb-4 text-zinc-600 text-lg">
                A estrutura única do domo cria{" "}
                <span className="font-bold text-xl">
                  um ambiente amplo e intimista,
                </span>{" "}
                <br /> permitindo uma conexão profunda com a paisagem ao redor.{" "}
              </p>
            </div>
            <Image
              src="/inside-2.png"
              alt="Interior 2"
              width={341}
              height={461}
              priority={true}
              className="hidden lg:block"
            />
            <Image
              src="/inside-2-flat.png"
              alt="Interior 2"
              width={393}
              height={531}
              priority={true}
              className="lg:hidden block w-full"
            />
          </div>
          <p className="hidden lg:block text-zinc-600 text-lg">
            A estrutura única do domo cria{" "}
            <span className="font-bold text-xl">
              um ambiente amplo e intimista,
            </span>{" "}
            <br /> permitindo uma conexão profunda com a paisagem ao redor.{" "}
          </p>
          <div className="flex lg:flex-row flex-col gap-8 mt-11">
            <Image
              src="/inside-3.png"
              alt="Interior 3"
              width={819}
              height={461}
              priority={true}
              className="hidden lg:block"
            />
            <div className="flex flex-col justify-center items-center gap-10">
              <p className="mx-4 max-w-[344px] text-zinc-600 text-lg">
                As <span className="font-bold text-xl">amplas janelas</span>{" "}
                oferecem vistas panorâmicas deslumbrantes, cada amanhecer e
                entardecer se tornam espetáculos inesquecíveis.
              </p>
              <Image
                src="/inside-3-flat.png"
                alt="Interior 3"
                width={393}
                height={489}
                priority={true}
                className="lg:hidden w-full"
              />
              <Image
                src="/inside-4.png"
                alt="Interior 4"
                width={344}
                height={322}
                priority={true}
                className="hidden lg:block"
              />
              <Image
                src="/inside-4-flat.png"
                alt="Interior 4"
                width={344}
                height={322}
                priority={true}
                className="lg:hidden w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* BATHROOMS */}
      <div className="flex flex-col items-center lg:my-10">
        <Image
          src="/sliced-logo.png"
          alt="Detalhe logo"
          width={250}
          height={97}
          priority={true}
          className="hidden lg:block"
        />
        <div className="flex flex-col justify-center gap-8 bg-white/40 lg:mx-4 xl:mx-auto lg:p-10 lg:rounded-3xl max-w-screen-xl">
          <h2 className="mt-8 lg:mt-0 font-cursive text-red-600 text-5xl lg:text-left text-center">
            O Banheiro
          </h2>
          <div className="flex lg:flex-row flex-col gap-8">
            <Image
              src="/bathroom-1.png"
              alt="Banheiro 1"
              width={258}
              height={496}
              priority={true}
              className="hidden xl:block"
            />
            <div className="flex flex-col gap-8 max-w-[623px]">
              <Image
                src="/bathroom-2.png"
                alt="Banheiro 2"
                width={623}
                height={369}
                priority={true}
                className="hidden lg:block"
              />
              <Image
                src="/bathroom-2-flat.png"
                alt="Banheiro 2"
                width={393}
                height={410}
                priority={true}
                className="lg:hidden w-full"
              />
              <p className="mx-4 lg:mx-0 text-zinc-600 text-lg">
                Imagine-se relaxando em um tradicional ofurô de madeira, onde a
                água quente proporciona uma sensação de profundo bem-estar.
                Através da janela, uma vista espetacular do lago se revela,
                criando um cenário perfeito de tranquilidade e beleza natural. 
              </p>
            </div>
            <div className="flex flex-col justify-center items-center gap-8">
              <Image
                src="/bathroom-3.png"
                alt="Banheiro 3"
                width={247}
                height={369}
                priority={true}
                className="hidden lg:block"
              />
              <Image
                src="/bathroom-3-flat.png"
                alt="Banheiro 3"
                width={393}
                height={587}
                priority={true}
                className="lg:hidden w-full"
              />
              <Image
                src="/ofuro-wood-signature.svg"
                alt="Selo Wood Signature Ofurô"
                width={156}
                height={114}
                priority={true}
                className="hidden lg:block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className="flex flex-col justify-center items-center lg:items-start gap-8 bg-white lg:mx-4 xl:mx-auto lg:my-20 lg:p-10 lg:rounded-3xl max-w-screen-xl"
        id="dome-options"
      >
        <h2 className="mt-8 lg:mt-0 font-cursive text-red-600 text-5xl">
          Versatilidade
        </h2>
        <p className="mx-9 lg:mx-0 max-w-[572px] lg:max-w-full font-medium text-zinc-600 text-lg">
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
              className="hidden lg:block"
            />
            <Image
              src="/bed-dome-1-flat.png"
              alt="Cama domo 1"
              width={572}
              height={322}
              priority={true}
              className="lg:hidden"
            />
            <p className="lg:hidden z-10 -mt-20 ml-8 text-white text-3xl">
              Domo 1
            </p>
            <p className="hidden lg:block text-red-700 text-3xl">Domo 1</p>
            <p className="mx-9 lg:mx-0 max-w-[572px] text-zinc-600 text-xl">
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
              className="hidden lg:block"
            />
            <Image
              src="/bed-dome-2-flat.png"
              alt="Cama domo 2"
              width={572}
              height={322}
              priority={true}
              className="lg:hidden mt-12"
            />
            <p className="lg:hidden z-10 -mt-20 mb-10 text-white text-3xl">
              Domo 2
            </p>
            <p className="hidden lg:block text-red-700 text-3xl">Domo 2</p>

            <p className="mx-9 lg:mx-0 max-w-[549px] text-zinc-600 text-xl">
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

      {/* ABOUT THE PROJECT */}
      <div className="flex xl:flex-row flex-col justify-center items-center xl:items-start gap-6 bg-[#BCBDAC] lg:mx-4 xl:mx-auto lg:my-10 lg:p-10 lg:rounded-3xl max-w-screen-xl">
        <Image
          src="/project.png"
          alt="Projeto do domo"
          width={810}
          height={556}
          priority={true}
          className="hidden lg:block"
        />
        <div className="max-w-[810px]">
          <h2 className="my-10 lg:my-0 font-cursive text-[#132A10] text-6xl lg:text-left text-center">
            O Projeto
          </h2>
          <Image
            src="/project.png"
            alt="Projeto do domo"
            width={810}
            height={556}
            priority={true}
            className="lg:hidden px-4"
          />
          <p className="mt-6 mb-20 lg:mb-0 lg:p-0 px-6 text-zinc-600 text-xl">
            Com um design cuidadosamente planejado, nossa suíte oferece{" "}
            <strong>conforto e privacidade</strong>, integrando-se
            harmoniosamente com a natureza ao redor.
            <br />
            <br />
            Explore cada cantinho deste espaço acolhedor e prepare-se para uma
            estadia inesquecível.
          </p>
        </div>
      </div>

      {/* MAPS */}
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
