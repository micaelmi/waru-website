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
    <div className="flex flex-col items-center justify-between w-32 gap-2 my-4">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={true}
      />
      <p className="font-semibold">{label}</p>
    </div>
  );
}
