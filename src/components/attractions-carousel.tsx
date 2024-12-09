"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { AttractionCard } from "./attraction-card";
import { attractions } from "@/data/attractions";

export default function AttractionsCarousel() {
  return (
    <Carousel
      className="px-6 max-w-full lg:max-w-xl"
      opts={{
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 3000,
        }),
      ]}
    >
      <CarouselContent>
        {attractions.map((attraction, index) => {
          return (
            <CarouselItem
              key={index}
              className="flex justify-center items-center"
            >
              <AttractionCard
                image={attraction.image}
                title={attraction.title}
                description={attraction.description}
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
