import Image from "next/image";

export function IconCard({
  src,
  alt,
  width,
  height,
  label,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}) {
  return (
    <div className="flex flex-col justify-between items-center gap-2 my-4 w-32">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={true}
      />
      <p className="font-semibold text-[#CE574E]">{label}</p>
    </div>
  );
}
