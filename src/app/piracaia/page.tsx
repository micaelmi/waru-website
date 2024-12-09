import { AttractionCard } from "@/components/attraction-card";
import AttractionsCarousel from "@/components/attractions-carousel";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
import RestaurantsCarousel from "@/components/restaurants-carousel";
import { attractions } from "@/data/attractions";
import { restaurants } from "@/data/restaurants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Piracaia | Waru Piracaia",
  description: "Conheça algumas atrações e restaurantes da cidade Piracaia.",
};

export default function Piracaia() {
  return (
    <main className="max-w-full">
      <Menu />
      <div>
        <img
          src="/piracaia-gate.png"
          alt="Placa Bem-vindo a Piracaia"
          className="lg:block hidden w-full max-h-[90vh]"
        />
        <img
          src="/piracaia-gate-mobile.png"
          alt="Placa Bem-vindo a Piracaia"
          className="lg:hidden w-full max-h-[90vh]"
        />
        {/* <div className="absolute inset-0 bg-black opacity-30 max-h-[90vh]" /> */}
      </div>
      <div className="flex lg:flex-row flex-col gap-8 mx-auto px-4 py-16 max-w-screen-lg">
        <p className="text-lg text-zinc-600">
          Piracaia, situada na Serra da Mantiqueira, à{" "}
          <strong>
            apenas 90km de São Paulo, combina história, arquitetura e beleza
            natural.
          </strong>{" "}
          A cidade é famosa por seu turismo religioso, destacando-se a Igreja
          Matriz Santo Antônio da Cachoeira, com pinturas de todos os 265 papas
          no teto, e outras igrejas históricas como Nossa Senhora do Rosário e
          Santa Cruz do Leopoldo.
        </p>
        <p className="text-lg text-zinc-600">
          Para os amantes da natureza, o Parque Ecológico da Boa Vista oferece
          trilhas e o mirante do Morro da Boa Vista, com uma vista deslumbrante
          a 1.500 metros de altura. Além disso, a cidade é cortada por rios e
          represas, como as do sistema Cantareira, ideal para a prática de
          esportes náuticos.
        </p>
      </div>
      <div className="bg-stone-300 px-4 py-16 w-full">
        <h1 className="mb-8 font-cursive text-7xl text-center text-red-700">
          Destaques
        </h1>
        <div className="md:flex flex-wrap justify-center items-center gap-16 hidden mx-auto max-w-screen-xl">
          {attractions.map((attraction, index) => {
            return (
              <AttractionCard
                key={index}
                image={attraction.image}
                title={attraction.title}
                description={attraction.description}
              />
            );
          })}
        </div>
        <div className="flex justify-center items-center gap-16 md:hidden mx-auto overflow-hidden">
          <AttractionsCarousel />
        </div>
      </div>
      <div className="px-4 py-20 w-full">
        <h1 className="mb-8 font-cursive text-7xl text-center text-red-700">
          Onde comer
        </h1>
        <div className="md:flex flex-wrap justify-center items-center gap-16 hidden mx-auto max-w-screen-xl">
          {restaurants.map((restaurant, index) => {
            return (
              <AttractionCard
                key={index}
                image={restaurant.image}
                title={restaurant.title}
                description={restaurant.description}
              />
            );
          })}
        </div>

        <div className="flex justify-center items-center gap-16 md:hidden mx-auto overflow-hidden">
          <RestaurantsCarousel />
        </div>
      </div>
      <Footer />
      <BackToTop />
    </main>
  );
}
