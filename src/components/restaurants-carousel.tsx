"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { AttractionCard } from "./attraction-card";
import { restaurants } from "@/data/restaurants";

export default function RestaurantsCarousel() {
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
        {restaurants.map((restaurant, index) => {
          return (
            <CarouselItem
              key={index}
              className="flex justify-center items-center"
            >
              <AttractionCard
                image={restaurant.image}
                title={restaurant.title}
                description={restaurant.description}
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
