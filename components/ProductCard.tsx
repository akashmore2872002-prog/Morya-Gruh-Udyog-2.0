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
      : "/products/Bhajani%20Chakli.jpg";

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
    if (
      isOutOfStock ||
      adding
    ) {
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
    <article className="group w-full min-w-0 overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-md transition-all duration-300 hover:shadow-xl sm:rounded-3xl">

      {/* PRODUCT IMAGE */}

      <div className="relative aspect-square w-full overflow-hidden bg-[#fff8e8]">

        <Image
          src={safeImage}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45">

            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700 sm:px-5">
              Out of Stock
            </span>

          </div>
        )}

      </div>

      {/* PRODUCT CONTENT */}

      <div className="min-w-0 p-4 sm:p-5">

        <h3 className="break-words text-lg font-extrabold leading-tight text-[#24120f] sm:text-xl">
          {name}
        </h3>

        <p className="mt-2 min-h-[40px] break-words text-sm leading-6 text-gray-500 sm:text-base">
          {description}
        </p>

        {/* PRICE */}

        <div className="mt-4">

          <p className="text-xl font-extrabold text-[#7b1e1e] sm:text-2xl">
            ₹{formattedPrice}
          </p>

          <p className="mt-1 text-xs font-semibold text-gray-500 sm:text-sm">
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
          className="mt-5 min-h-[48px] w-full rounded-full bg-[#7b1e1e] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#5e1515] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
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