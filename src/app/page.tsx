import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
import { MyCarousel } from "@/components/my-carousel";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Star } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const carouselImages = ["bg-home-1.png", "bg-home-2.png", "bg-home-3.png"];
  const carouselMobileImages = [
    "bg-home-1-mobile.png",
    "bg-home-2-mobile.png",
    "bg-home-3-mobile.png",
  ];
  const domeImages = [
    "dome-1.png",
    "dome-carousel-2.png",
    "dome-carousel-3.png",
    "dome-carousel-4.png",
    "dome-carousel-5.png",
    "dome-carousel-6.png",
  ];

  return (
    <main className="bg-stone-300 max-w-full">
      <Menu />
      <MyCarousel
        carouselImages={carouselImages}
        darker={true}
        className="md:flex hidden max-h-[90vh]"
      />

      <MyCarousel
        carouselImages={carouselMobileImages}
        darker={true}
        className="md:hidden max-h-[90vh]"
      />

      <div className="flex lg:flex-row flex-col justify-center items-center lg:items-start gap-14 px-4 py-20">
        <Image
          src="/colored-full-logo.svg"
          alt="Logo Waru Piracaia"
          width={203}
          height={246}
          priority={true}
        />
        <div className="space-y-8 mx-[5%] max-w-[90%] lg:max-w-[478px]">
          <h1 className="lg:max-w-sm font-light text-3xl text-red-800">
            Descubra um Refúgio de Tranquilidade e Conexão com a Natureza
          </h1>
          <p className="font-medium text-lg text-zinc-600">
            Aproveite a paisagem encantadora deste lugar em meio à natureza,
            onde cada detalhe foi pensado para proporcionar uma experiência
            única e revitalizante. Localizado a{" "}
            <strong>apenas 90 minutos de São Paulo</strong> e a 15 minutos de
            carro de excelentes restaurantes na cidade, o Waru Piracaia é para
            quem busca escapar do ritmo acelerado da vida urbana e se reconectar
            com o essencial.
          </p>
          <Link
            href="accommodations#dome-options"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-red-800 hover:bg-red-700 font-semibold text-zinc-50 uppercase"
            )}
          >
            Reservar
          </Link>
        </div>
      </div>

      <div className="flex lg:flex-row flex-col justify-center items-center gap-8 bg-gray-600 mx-4 xl:mx-auto p-14 rounded-3xl max-w-screen-xl">
        <MyCarousel
          carouselImages={domeImages}
          className="bg-transparent rounded-3xl max-w-xl"
        />
        <div className="space-y-8 max-w-[550px] lg:max-w-[430px]">
          <h2 className="max-w-sm font-light text-3xl text-zinc-50">
            Domos Geodésicos
          </h2>
          <p className="font-medium text-lg text-zinc-50">
            Nossas suítes em domos geodésicos, inspiradas na obra de Buckminster
            Fuller, oferecem um espaço aconchegante com vista para um lindo
            lago.
            <br />
            <br />A estrutura harmoniosa e as amplas janelas proporcionam luz
            natural e serenidade, criando um ambiente ideal para relaxamento e
            reflexão.
          </p>
          <Button className="bg-zinc-400 hover:bg-zinc-300 font-semibold text-gray-600">
            Acomodações
          </Button>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-10 mx-4 py-20 text-gray-600">
        <h3 className="font-cursive text-6xl">Depoimentos</h3>
        <div className="flex flex-col items-center">
          <p className="font-bold">Kassye</p>
          <div className="flex gap-2">
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
          </div>
          <p className="py-8 max-w-lg font-medium text-center text-lg">
            “Fomos com a expectativa de ser uma hospedagem criativa,
            aconchegante que nos desse uma boa visão da natureza, e podemos
            dizer que foi exatamente isto que tivemos ao nos hospedarmos no
            Waru.”
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-20 mx-4">
        <div className="flex flex-col items-center">
          <Image
            src="/sliced-logo.png"
            alt="Detalhe logo"
            width={250}
            height={97}
            priority={true}
          />
          <Image
            src="/ranch-1.png"
            alt="Espaço de convivência"
            width={1373}
            height={775}
            priority={true}
          />
        </div>
        <div className="flex flex-col justify-center items-center space-y-10">
          <p className="max-w-[400px] font-medium text-center text-gray-700 text-lg">
            Venha para o Waru Piracaia, onde a natureza, o conforto e a
            hospitalidade se encontram para criar memórias inesquecíveis.
          </p>
          <Link
            href="accommodations#dome-options"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-red-800 hover:bg-red-700 font-semibold text-zinc-50 uppercase"
            )}
          >
            Reservar
          </Link>
        </div>
      </div>

      <div className="flex md:flex-row flex-col justify-center items-center gap-6 mx-4 xl:mx-auto pt-20 pb-6 lg:pb-8 max-w-screen-xl">
        <div className="flex flex-col justify-end items-center shadow-gray-700 shadow-lg rounded-[2rem] md:w-[48%]">
          <Image
            src="/yoga.png"
            alt="Yoga"
            width={668}
            height={562}
            priority={true}
            className="relative"
          />
          <div className="absolute space-y-4 pb-6 text-center">
            <h3 className="font-light text-5xl text-sky-200">yoga</h3>
            <p className="font-cursive text-3xl text-zinc-50 lg:text-5xl">
              com a Prof. Maga Miranda
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-start items-center shadow-gray-700 shadow-lg rounded-[2rem] md:w-[48%]">
          <Image
            src="/dome-stars.png"
            alt="Domo sob as estrelas"
            width={668}
            height={562}
            priority={true}
            className="relative"
          />
          <div className="absolute space-y-2 pt-6 text-center">
            <p className="font-cursive text-5xl text-zinc-50">Hospede-se</p>
            <h3 className="font-light text-4xl text-yellow-500">
              sob as estrelas
            </h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-start items-center mx-4 xl:mx-auto mb-20 rounded-[2rem] max-w-screen-xl">
        <div className="flex flex-col items-center">
          <Image
            src="/place-1.png"
            alt="O espaço Waru Piracaia"
            width={1360}
            height={579}
            priority={true}
            className="relative"
          />
          <Image
            src="/sliced-logo.png"
            alt="Detalhe logo"
            width={250}
            height={97}
            priority={true}
            className="rotate-180"
          />
        </div>
        <div className="absolute space-y-2 pt-6 text-center">
          <h3 className="font-light text-4xl text-indigo-400">o espaço</h3>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center mb-32 pt-20">
        <div className="relative bg-stone-400 w-full h-96"></div>
        <Image
          src="/gallery.png"
          alt="Logo Waru Piracaia"
          width={777}
          height={512}
          priority={true}
          className="absolute"
        />
      </div>

      <Footer />
      <BackToTop />
    </main>
  );
}
