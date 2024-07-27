import { Menu } from "@/components/menu";
import { MyCarousel } from "@/components/my-carousel";
import Image from "next/image";
import { IconCard } from "./icon-card";

export default function Accommodations() {
  const carouselImages = ["bg-home-3.png", "bg-home-2.png", "bg-home-1.png"];
  const carouselMobileImages = [
    "bg-home-3-mobile.png",
    "bg-home-2-mobile.png",
    "bg-home-1-mobile.png",
  ];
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
      <div className="flex flex-col xl:flex-row items-center justify-center gap-8 mx-8 py-16 xl:max-w-screen-xl xl:mx-auto">
        <Image
          src="/dome-2.png"
          alt="Domo visto de fora"
          width={777}
          height={536}
          priority={true}
        />
        <div className="flex flex-col md:flex-row xl:flex-col gap-4 xl:py-12 max-w-[700px] xl:max-w-[500px]">
          <div className="space-y-4">
            <h1 className="text-5xl text-red-700 font-cursive">
              Exclusividade e Tranquilidade
            </h1>
            <p className="text-zinc-600 text-lg">
              Com apenas dois domos disponíveis, sua estadia será marcada pela
              paz e pelo silêncio, longe do agito e da aglomeração.
              <br />
              <br />
              Experimente momentos de pura tranquilidade em um ambiente
              acolhedor e reservado, ideal para relaxar e renovar as energias.
            </p>
          </div>
          <div className="self-center xl:self-auto flex flex-col items-center justify-center gap-2 w-60 p-4 aspect-square bg-white shadow-md shadow-gray-700 text-center rounded-2xl">
            <Image
              src="/trophy.png"
              alt="Troféu"
              width={55}
              height={55}
              priority={true}
            />
            <h3 className="font-semibold text-red-500 px-12">
              Top 1% das acomodações no Airbnb
            </h3>
            <p className="text-sm text-gray-600 font-medium">
              Com base em avaliações, comentários e confiabilidade
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white flex flex-wrap justify-center gap-2 text-red-500 py-12 px-4">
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
    </main>
  );
}
