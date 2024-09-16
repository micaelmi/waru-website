"use client";
import { cn } from "@/lib/utils";
import { Circle } from "@phosphor-icons/react";
import { useState, useEffect } from "react";

export function MyCarousel({
  carouselImages,
  darker,
  className,
}: {
  carouselImages: string[];
  darker?: boolean;
  className?: string;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const changeImage = () => {
      setFade(true);
      setTimeout(() => {
        setFade(false);
        setCurrentImageIndex((prevIndex) =>
          prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
        );
      }, 500); // Tempo da animação de fade (1 segundo)
    };

    const interval = setInterval(changeImage, 5000); // Muda a imagem a cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  function navigateToImage(index: number) {
    setCurrentImageIndex(index);
  }

  return (
    <div
      className={cn(
        "relative w-full flex items-center justify-center overflow-hidden bg-zinc-900",
        className
      )}
    >
      <img
        className={`w-full transition-opacity duration-500 ${
          fade ? "opacity-0" : "opacity-100"
        }`}
        src={carouselImages[currentImageIndex]}
        alt={`carousel image`}
      />
      {darker && (
        <div
          className={`absolute inset-0 bg-black opacity-30 ${
            fade ? "opacity-0" : "opacity-30"
          }`}
        />
      )}
      <div className="bottom-4 md:bottom-8 absolute flex gap-4">
        {carouselImages.map((_, index) => {
          return (
            <div
              key={index}
              onClick={() => navigateToImage(index)}
              className="text-xl text-zinc-50 md:text-2xl hover:text-amber-300 transition-colors cursor-pointer"
            >
              {index === currentImageIndex ? (
                <Circle weight="fill" />
              ) : (
                <Circle />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
