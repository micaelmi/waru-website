import { Menu } from "@/components/menu";
import { MyCarousel } from "@/components/my-carousel";

export default function Home() {
  const carouselImages = ["bg-home-1.png", "bg-home-2.png", "bg-home-3.png"];

  return (
    <main className="max-w-full">
      <Menu />
      <MyCarousel
        carouselImages={carouselImages}
        darker={true}
        className="max-h-[90vh]"
      />
    </main>
  );
}
