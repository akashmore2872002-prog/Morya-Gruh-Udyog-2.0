"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

type ProductCardProps = {
  id: string;
  name: string;
  description: string;
  price: number;
  weight?: string;
  image?: string;
  stock?: number;
};

export default function ProductCard({
  id,
  name,
  description,
  price,
  weight = "1 kg",
  image,
  stock = 0,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const [adding, setAdding] = useState(false);

  const safeImage =
    typeof image === "string" &&
    image.trim() !== ""
      ? image
      : "/products/chakli.jpg";

  const numericPrice =
    typeof price === "number"
      ? price
      : Number(price) || 0;

  const safeWeight =
    typeof weight === "string" &&
    weight.trim() !== ""
      ? weight
      : "1 kg";

  const numericStock =
    typeof stock === "number"
      ? stock
      : Number(stock) || 0;

  const isOutOfStock =
    numericStock <= 0;

  const formattedPrice =
    numericPrice.toLocaleString("en-IN");

  const handleAddToCart = () => {
    if (isOutOfStock || adding) {
      return;
    }

    try {
      setAdding(true);

      addToCart({
        id,
        name,
        price: numericPrice,
        image: safeImage,
        quantity: 1,
      });

      setTimeout(() => {
        setAdding(false);
      }, 800);
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      setAdding(false);
    }
  };

  return (
    <article className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#eadfce]">

      {/* PRODUCT IMAGE */}

      <div className="relative aspect-square overflow-hidden bg-[#fff8e8]">

        <Image
          src={safeImage}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">

            <span className="bg-white text-red-700 px-5 py-2 rounded-full font-bold">
              Out of Stock
            </span>

          </div>
        )}

      </div>

      {/* PRODUCT CONTENT */}

      <div className="p-5">

        <h3 className="text-xl font-extrabold text-[#24120f]">
          {name}
        </h3>

        <p className="mt-2 text-sm text-gray-500 line-clamp-2 min-h-[40px]">
          {description}
        </p>

        {/* PRICE */}

        <div className="mt-4">

          <p className="text-2xl font-extrabold text-[#7b1e1e]">
            ₹{formattedPrice}
          </p>

          <p className="text-sm font-semibold text-gray-500 mt-1">
            per {safeWeight}
          </p>

        </div>

        {/* ADD TO CART */}

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={
            adding ||
            isOutOfStock
          }
          className="w-full mt-5 rounded-full bg-[#7b1e1e] text-white py-3 px-4 font-bold text-sm hover:bg-[#5e1515] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isOutOfStock
            ? "Out of Stock"
            : adding
            ? "✓ Added to Cart"
            : "Add to Cart"}
        </button>

      </div>

    </article>
  );
}