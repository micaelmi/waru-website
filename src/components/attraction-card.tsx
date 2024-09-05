interface AttractionCardProps {
  image: string;
  title: string;
  description: string;
}
export function AttractionCard({
  image,
  title,
  description,
}: AttractionCardProps) {
  return (
    <div className="flex flex-col gap-4 w-[310px] text-center">
      <img src={image} alt={title} className="pl-4" />
      <h3 className="font-bold text-2xl text-zinc-700">{title}</h3>
      <p className="text-lg text-zinc-700">{description}</p>
    </div>
  );
}
