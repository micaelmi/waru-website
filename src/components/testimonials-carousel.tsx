"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Star } from "@phosphor-icons/react";

export default function TestimonialsCarousel() {
  const testimonials = [
    {
      author: "Kassye",
      text: "“Fomos com a expectativa de ser uma hospedagem criativa, aconchegante que nos desse uma boa visão da natureza, e podemos dizer que foi exatamente isto que tivemos ao nos hospedarmos no Waru.”",
    },
    {
      author: "Charlene",
      text: "Fomos super bem recebidos e o lugar é muito bacana! Sem dúvida uma ótima experiência :)",
    },
    {
      author: "Laura",
      text: "A experiência vale cada centavo, o domo eh simplesmente um luxo. Pudemos ver o nascer da lua cheia, as estrelas, relaxar muito bem acomodados. ",
    },
    {
      author: "Paula",
      text: "Tudo muito novo, internet excelente e simpatia dos anfritriões é espetacular. é uma imersão diferenciada.",
    },
    {
      author: "Rafael",
      text: "Os melhores anfitriões que já tive no Airbnb. Fomos super bem recebidos, td pensado pela Maga e Renato. A represa é uma atração a parte, deliciosa.",
    },
    {
      author: "Juliana",
      text: "Foi uma linda surpresa. Renato e Maga possuem o verdadeiro espírito de hospitalidade, nos sentimos muito acolhidos e a vontade. ",
    },
  ];
  return (
    <Carousel
      className="px-6 max-w-full lg:max-w-xl"
      opts={{
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 6000,
        }),
      ]}
    >
      <CarouselContent>
        {testimonials.map((testimonial, index) => {
          return (
            <CarouselItem key={index}>
              <div className="flex flex-col items-center">
                <p className="font-bold">{testimonial.author}</p>
                <div className="flex gap-2">
                  <Star weight="fill" />
                  <Star weight="fill" />
                  <Star weight="fill" />
                  <Star weight="fill" />
                  <Star weight="fill" />
                </div>
                <p className="py-8 max-w-lg font-medium text-center text-lg">
                  {testimonial.text}
                </p>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
