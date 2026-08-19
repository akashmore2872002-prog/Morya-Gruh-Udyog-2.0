"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const cleanPrice =
    Number(
      price
        ?.replace(/[₹,]/g, "")
        .split(" ")[0]
    ) || 0;

  const handleAddToCart = () => {
    if (cleanPrice <= 0) {
      alert("Product price is not available.");
      return;
    }

    addToCart({
      name,
      price: cleanPrice,
      image,
      quantity,
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  return (
    <div className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">

      {/* PRODUCT IMAGE */}

      <Link href={`/products/${encodeURIComponent(id)}`}>

        <div className="relative w-full h-64 overflow-hidden bg-gray-100">

          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl">
              🍪
            </div>
          )}

        </div>

      </Link>


      {/* PRODUCT INFORMATION */}

      <div className="p-5">

        <Link href={`/products/${encodeURIComponent(id)}`}>

          <h3 className="text-xl font-bold text-[#7b1e1e] hover:text-[#d4a017] transition">
            {name}
          </h3>

        </Link>


        <p className="text-gray-600 mt-2 leading-relaxed">
          {description}
        </p>


        {/* PRICE */}

        <p className="text-lg font-bold text-[#d4a017] mt-3">
          {price}
        </p>


        {/* QUANTITY */}

        <div className="mt-5 flex items-center justify-between">

          <span className="text-sm font-semibold text-gray-600">
            Quantity
          </span>

          <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">

            <button
              type="button"
              onClick={decreaseQuantity}
              className="w-9 h-9 flex items-center justify-center text-lg font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
            >
              −
            </button>

            <span className="w-10 text-center font-bold">
              {quantity}
            </span>

            <button
              type="button"
              onClick={increaseQuantity}
              className="w-9 h-9 flex items-center justify-center text-lg font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
            >
              +
            </button>

          </div>

        </div>


        {/* ADD TO CART */}

        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full mt-5 py-3 rounded-full font-bold transition ${
            added
              ? "bg-green-600 text-white"
              : "bg-[#7b1e1e] text-white hover:bg-[#5e1515]"
          }`}
        >
          {added ? "✓ Added to Cart" : "🛒 Add to Cart"}
        </button>


        {/* VIEW PRODUCT */}

        <Link
          href={`/products/${encodeURIComponent(id)}`}
          className="block w-full mt-3 text-center border-2 border-[#7b1e1e] text-[#7b1e1e] py-3 rounded-full font-bold hover:bg-[#7b1e1e] hover:text-white transition"
        >
          View Product
        </Link>

      </div>

    </div>
  );
}