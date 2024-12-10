import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "O Espaço | Waru Piracaia",
  description: "Veja detalhes sobre o espaço que rodeia os domos.",
};

export default function Place() {
  return (
    <main className="bg-slate-700 lg:bg-white max-w-full">
      <Menu />
      <div>
        <img
          src="/place.png"
          alt="Ambiente do Waru"
          className="lg:block hidden w-full max-h-[50vh]"
        />
        <img
          src="/place-mobile.png"
          alt="Ambiente do Waru"
          className="lg:hidden w-full max-h-[80vh]"
        />
      </div>
      <div className="flex lg:flex-row flex-col justify-center items-center gap-8 bg-[#516570] lg:bg-white mx-auto px-4 py-16 max-w-screen-lg">
        <Image
          src="/logo-edge.svg"
          alt="Logo Waru"
          width={146}
          height={145}
          priority={true}
          className="lg:block hidden"
        />
        <p className="px-10 lg:px-0 text-lg text-white lg:text-zinc-600">
          Aprecie o charme das coisas simples do campo, como desfrutar de uma
          rede para deitar e relaxar, um espaço aconchegante para fogueira,
          perfeito para noites sob as estrelas, tomar um café da manhã no
          gramado em frente à cozinha rural com uma vista deslumbrante para a
          represa.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center gap-8 lg:gap-16 bg-slate-700 py-8 lg:p-16 pb-32 w-full">
        <Image
          src="/ranch-lg.png"
          alt="Rancho por fora"
          width={1307}
          height={571}
          priority={true}
          className="lg:block hidden"
        />
        <Image
          src="/ranch-mobile.png"
          alt="Rancho por fora"
          width={392}
          height={213}
          priority={true}
          className="lg:hidden w-full"
        />
        <Image
          src="/ranch-inside-mobile.png"
          alt="Rancho por dentro"
          width={392}
          height={226}
          priority={true}
          className="lg:hidden w-full"
        />
        <div className="lg:flex flex-wrap justify-center gap-8 hidden">
          <Image
            src="/ranch-inside.png"
            alt="Rancho por dentro"
            width={633}
            height={365}
            priority={true}
          />

          <Image
            src="/chickens.png"
            alt="Galinhas"
            width={640}
            height={361}
            priority={true}
          />
        </div>
      </div>
      <div className="relative z-10 flex xl:flex-row flex-col-reverse justify-center items-center gap-12 bg-[#C0B4A1] mx-4 lg:mx-auto -mt-20 p-8 lg:p-16 rounded-3xl max-w-screen-xl">
        <Image
          src="/ranch-2.png"
          alt="Rancho iluminado"
          width={792}
          height={427}
          priority={true}
        />
        <div>
          <h2 className="font-cursive text-5xl text-red-600">O Rancho</h2>
          <p className="text-lg text-zinc-600">
            Imagine começar o dia com um delicioso café da manhã, preparado com
            ingredientes frescos e locais, enquanto aprecia os{" "}
            <strong>sons e as paisagens do campo. </strong>
            <br />
            <br />
            Esse espaço não é apenas uma cozinha; é também um ponto de encontro
            onde as <strong>conexões humanas</strong> enriquecem sua estadia e
            tornam cada momento mais especial.
          </p>
        </div>
      </div>
      <Image
        src="/dome-3.png"
        alt="Domos e represa"
        width={1441}
        height={706}
        priority={true}
        className="-mt-10 lg:-mt-20 w-screen"
      />
      <div className="bg-slate-600">
        <div className="flex lg:flex-row flex-col justify-center gap-16 mx-auto p-8 lg:p-16 max-w-screen-xl">
          <div>
            <h2 className="my-6 lg:my-0 font-cursive text-5xl text-lime-500">
              O Local
            </h2>
            <p className="text-lg text-white">
              Waru é o sítio onde moramos desde 2011. Um lugar construído com
              muita dedicação e significado e onde nossos filhos tiveram a
              oportunidade de crescer em meio à natureza.
              <br />
              <br />A área dos Domos foi inaugurada no início de 2024 e desde
              então temos dedicado toda a nossa atenção para oferecer
              experiências memoráveis aos nossos convidados.
            </p>
          </div>
          <Image
            src="/map-draw.png"
            alt="Desenho do mapa do local"
            width={722}
            height={482}
            priority={true}
            className="lg:max-w-[70%]"
          />
        </div>
      </div>
      <div className="bg-[#D2F8E2]">
        <div className="mx-auto px-8 lg:px-12 pt-20 max-w-screen-xl">
          <div className="flex lg:flex-row flex-col gap-4 lg:gap-12 mb-8">
            <h2 className="font-cursive text-[#B75151] text-5xl">O Entorno</h2>
            <p className="max-w-xl text-gray-700 text-lg">
              O Waru está estratégicamente situado numa área que oferece a
              tranquilidade do campo e a bela paisagem da represa ao mesmo tempo
              em que fica à uma distância confortável das comodidades do centro
              da cidade.
            </p>
          </div>
          <Image
            src="/distance-map.png"
            alt="Desenho do mapa do local"
            width={1207}
            height={565}
            priority={true}
          />
        </div>
      </div>
      <Footer />
      <BackToTop />
    </main>
  );
}
