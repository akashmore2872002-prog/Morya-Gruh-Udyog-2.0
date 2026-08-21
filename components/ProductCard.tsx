"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const numericPrice = Number(
    price.replace(/[^\d.]/g, "")
  );

  const handleAddToCart = () => {
    addToCart({
      id: 1,
      name,
      price: numericPrice,
      image,
      quantity: 1,
    });
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100">

      <div className="relative w-full h-64 bg-[#f7f5f1]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="p-5">

        <h3 className="text-xl font-extrabold text-[#7b1e1e]">
          {name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">

          <p className="text-xl font-extrabold text-gray-900">
            {price}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            className="bg-[#7b1e1e] text-white px-5 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}