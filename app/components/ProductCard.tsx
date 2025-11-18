import Image from "next/image";

interface Props {
  image: string;
  title: string;
  price: string;
}

export default function ProductCard({ image, title, price }: Props) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md p-4 cursor-pointer transition">
      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="rounded-md mb-3"
      />
      <h3 className="text-black font-medium mb-1">{title}</h3>
      <p className="text-green-600 font-semibold">{price}</p>
    </div>
  );
}
