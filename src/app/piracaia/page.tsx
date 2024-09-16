import { AttractionCard } from "@/components/attraction-card";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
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
          className="w-full max-h-[90vh]"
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
        <div className="flex flex-wrap justify-center items-center gap-16 mx-auto max-w-screen-xl">
          <AttractionCard
            image="gruta.png"
            title="Gruta Nossa Senhora"
            description="A Gruta de Nossa Senhora Aparecida é um destino de devoção católica. Recebe visitantes especialmente em datas religiosas."
          />
          <AttractionCard
            image="escadaria-cruzeiro.png"
            title="Escadaria de 590 Degraus"
            description="O esforço da subida é recompensado por uma bela vista da cidade, chegando no Santo Cruzeiro."
          />
          <AttractionCard
            image="cruzeiro.png"
            title="Santo Cruzeiro"
            description="Esculpido pelo arquiteto José Bonetti, e inaugurado em 1946. Com 14 metros de altura é considerado o maior da América Latina."
          />
          <AttractionCard
            image="casa-do-artesao.png"
            title="Casa do Artesão"
            description="Na entrada da cidade está linda estrutura de bambú apresenta os trabalhos dos artesões de Piracaia."
          />
          <AttractionCard
            image="rosario.png"
            title="Nossa Senhora do Rosário "
            description="Destaca-se pelo altar principal, adornado com dois belos anjos e uma linda estátua de Cristo no centro."
          />
          <AttractionCard
            image="matriz.png"
            title="Igreja Matriz"
            description="A Igreja Matriz de Santo Antônio da Cachoeira. No teto da igreja estão pintados os rostos de todos os Papas."
          />
          <AttractionCard
            image="parque-ecologico.png"
            title="Parque Ecológico"
            description="Conta com lago, pista de Cooper, playground, quadra de areia, viveiro de mudas, orquidário e lanchonete."
          />
          <AttractionCard
            image="cachoeira-peao.png"
            title="Cachoeira do Peão"
            description="Localizada no bairro rural do Pião, cerca de 25 km do centro da cidade, o trajeto é cercado por natureza."
          />
          <AttractionCard
            image="represa.png"
            title="Represa do Rio Cachoeira"
            description="Vital para garantir o fornecimento de água da Grande São Paulo, além de oferecer belas paisagens."
          />
        </div>
      </div>
      <div className="px-4 py-20 w-full">
        <h1 className="mb-8 font-cursive text-7xl text-center text-red-700">
          Onde comer
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-16 mx-auto max-w-screen-xl">
          <AttractionCard
            image="porta-ao-lado.png"
            title="Porta ao Lado"
            description="Local charmoso, ótima comida brasileira contemporânea."
          />
          <AttractionCard
            image="cervejaria-rolfsen.png"
            title="Cervejaria Rolfsen"
            description="Além de produzir a excelente cerveja artesanal, oferece refeições e música ao vivo aos sábados."
          />
          <AttractionCard
            image="pizzaria-portifolio.png"
            title="Portifolio Pizzaria"
            description="Tradicional pizzaria no centro de Piracaia."
          />
          <AttractionCard
            image="alambique.png"
            title="Alambique Lafaiete"
            description="Vende cachaça, licor, doces e queijos caseiros."
          />
          <AttractionCard
            image="hakuo.png"
            title="Hakuo"
            description="Logo na entrada da cidade, dentro do supermercado."
          />
          <AttractionCard
            image="bergamo.png"
            title="Bergamo"
            description="Um dos melhores restaurantes de cozinha italiana da região."
          />
        </div>
      </div>
      <Footer />
      <BackToTop />
    </main>
  );
}
