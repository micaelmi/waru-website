import Image from "next/image";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Top1Card() {
  return (
    <div className="self-center xl:self-auto flex flex-col justify-center items-center gap-2 bg-white shadow-gray-700 shadow-md p-4 rounded-2xl w-60 text-center aspect-square">
      <Image
        src="/trophy.png"
        alt="Troféu"
        width={55}
        height={55}
        priority={true}
      />
      <h3 className="px-12 font-semibold text-red-500">
        Top 1% das acomodações no Airbnb
      </h3>
      <p className="font-medium text-gray-600 text-sm">
        Com base em avaliações, comentários e confiabilidade
      </p>
    </div>
  );
}
