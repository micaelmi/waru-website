import { BackToTop } from "@/components/back-to-top";
import { Menu } from "@/components/menu";
import { MyCarousel } from "@/components/my-carousel";
import { Button } from "@/components/ui/button";
import { Star } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export default function Home() {
  const carouselImages = ["bg-home-1.png", "bg-home-2.png", "bg-home-3.png"];
  const carouselMobileImages = [
    "bg-home-1-mobile.png",
    "bg-home-2-mobile.png",
    "bg-home-3-mobile.png",
  ];
  const domeImages = ["dome-1.png"];

  return (
    <main className="max-w-full bg-stone-300">
      <Menu />
      <MyCarousel
        carouselImages={carouselImages}
        darker={true}
        className="max-h-[90vh] hidden md:flex"
      />

      <MyCarousel
        carouselImages={carouselMobileImages}
        darker={true}
        className="max-h-[90vh] md:hidden"
      />

      <div className="py-20 flex flex-col gap-14 justify-center items-center px-4 lg:flex-row lg:items-start">
        <Image
          src="/colored-full-logo.svg"
          alt="Logo Waru Piracaia"
          width={203}
          height={246}
          priority={true}
        />
        <div className="max-w-[90%] mx-[5%] lg:max-w-[478px] space-y-8">
          <h1 className="font-light text-3xl text-red-800 lg:max-w-sm">
            Descubra um Refúgio de Tranquilidade e Conexão com a Natureza
          </h1>
          <p className="font-medium text-zinc-600 text-lg">
            Aproveite a paisagem encantadora deste lugar em meio à natureza,
            onde cada detalhe foi pensado para proporcionar uma experiência
            única e revitalizante. Localizado a{" "}
            <strong>apenas 90 minutos de São Paulo</strong> e a 15 minutos de
            carro de excelentes restaurantes na cidade, o Waru Piracaia é para
            quem busca escapar do ritmo acelerado da vida urbana e se reconectar
            com o essencial.
          </p>
          <Button className="bg-red-800 uppercase font-semibold text-zinc-50 hover:bg-red-700">
            Reservar
          </Button>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-8 bg-gray-600 rounded-3xl p-14 mx-4 lg:flex-row max-w-screen-xl xl:mx-auto">
        <MyCarousel
          carouselImages={domeImages}
          className="rounded-3xl bg-transparent max-w-xl"
        />
        <div className="space-y-8 max-w-[550px] lg:max-w-[430px]">
          <h2 className="max-w-sm font-light text-3xl text-zinc-50">
            Domos Geodésicos
          </h2>
          <p className="font-medium text-zinc-50 text-lg">
            Nossas suítes em domos geodésicos, inspiradas na obra de Buckminster
            Fuller, oferecem um espaço aconchegante com vista para um lindo
            lago.
            <br />
            <br />A estrutura harmoniosa e as amplas janelas proporcionam luz
            natural e serenidade, criando um ambiente ideal para relaxamento e
            reflexão.
          </p>
          <Button className="bg-zinc-400 font-semibold text-gray-600 hover:bg-zinc-300">
            Acomodações
          </Button>
        </div>
      </div>

      <div className="py-20 flex flex-col gap-10 justify-center items-center text-gray-600 mx-4">
        <h3 className="text-6xl font-cursive">Depoimentos</h3>
        <div className="flex flex-col items-center">
          <p className="font-bold">Kassye</p>
          <div className="flex gap-2">
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
            <Star weight="fill" />
          </div>
          <p className="max-w-lg py-8 text-lg font-medium text-center">
            “Fomos com a expectativa de ser uma hospedagem criativa,
            aconchegante que nos desse uma boa visão da natureza, e podemos
            dizer que foi exatamente isto que tivemos ao nos hospedarmos no
            Waru.”
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-20 items-center justify-center mx-4">
        <Image
          src="/ranch-1.png"
          alt="Espaço de convivência"
          width={1373}
          height={775}
          priority={true}
        />
        <div className="flex flex-col items-center justify-center space-y-10">
          <p className="font-medium text-lg text-gray-700 text-center max-w-[400px]">
            Venha para o Waru Piracaia, onde a natureza, o conforto e a
            hospitalidade se encontram para criar memórias inesquecíveis.
          </p>
          <Button className="font-semibold text-xl uppercase text-zinc-50 bg-indigo-600 hover:bg-indigo-500 p-6">
            Reservar agora
          </Button>
        </div>
      </div>

      <div className="pt-20 flex flex-col gap-6 items-center justify-center mx-4 max-w-screen-xl xl:mx-auto pb-6 lg:pb-8 md:flex-row">
        <div className="md:w-[48%] rounded-[2rem] shadow-lg shadow-gray-700 flex flex-col items-center justify-end">
          <Image
            src="/yoga.png"
            alt="Yoga"
            width={668}
            height={562}
            priority={true}
            className="relative"
          />
          <div className="absolute text-center pb-6 space-y-4">
            <h3 className="font-light text-5xl text-sky-200">yoga</h3>
            <p className="text-3xl lg:text-5xl text-zinc-50 font-cursive">
              com a Prof. Maga Miranda
            </p>
          </div>
        </div>
        <div className="md:w-[48%] rounded-[2rem] shadow-lg shadow-gray-700 flex flex-col items-center justify-start">
          <Image
            src="/dome-stars.png"
            alt="Domo sob as estrelas"
            width={668}
            height={562}
            priority={true}
            className="relative"
          />
          <div className="absolute text-center pt-6 space-y-2">
            <p className="text-5xl text-zinc-50 font-cursive">Hospede-se</p>
            <h3 className="font-light text-4xl text-yellow-500">
              sob as estrelas
            </h3>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-4 xl:mx-auto rounded-[2rem] shadow-lg shadow-gray-700 flex flex-col items-center justify-start mb-20">
        <Image
          src="/the-space.png"
          alt="O espaço Waru Piracaia"
          width={1360}
          height={579}
          priority={true}
          className="relative"
        />
        <div className="absolute text-center pt-6 space-y-2">
          <h3 className="font-light text-4xl text-indigo-400">o espaço</h3>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center pt-20 mb-32">
        <div className="w-full h-96 bg-stone-400 relative"></div>
        <Image
          src="/gallery.png"
          alt="Logo Waru Piracaia"
          width={777}
          height={512}
          priority={true}
          className="absolute"
        />
      </div>

      <footer className="bg-stone-500 w-full flex justify-center">
        <Image
          src="/white-logo.svg"
          alt="Logo Waru Piracaia"
          width={165}
          height={58}
          priority={true}
          className="py-14"
        />
      </footer>
      <BackToTop />
    </main>
  );
}
