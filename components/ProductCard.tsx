"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  id: number | string;
  name: string;
  description: string;
  price: string | number;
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

  const numericId = typeof id === "string" ? Number(id) : id;

  const numericPrice =
    typeof price === "number"
      ? price
      : Number(String(price).replace(/[^\d.]/g, ""));

  const handleAddToCart = () => {
    addToCart({
      id: Number(id),
      name,
      price: numericPrice,
      image,
      quantity: 1,
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Morya Gruh Udyog 👋

I would like to order:

Product: ${name}
Price: ₹${numericPrice}

Please confirm availability and delivery details.

Thank you!`
  );

  const whatsappLink = `https://wa.me/918830042236?text=${whatsappMessage}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-[#fff8e8]">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5">
        <h3 className="text-lg font-extrabold text-[#7b1e1e] sm:text-xl">
          {name}
        </h3>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-600">
          {description}
        </p>

        <p className="mt-4 text-lg font-extrabold text-[#7b1e1e]">
          ₹{numericPrice}
        </p>

        {/* Buttons */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center rounded-full bg-[#7b1e1e] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#5e1515] active:scale-95"
          >
            🛒 Add to Cart
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${name} on WhatsApp`}
            className="flex w-full items-center justify-center rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#1ebe5d] active:scale-95"
          >
            📱 Order
          </a>
        </div>
      </div>
    </article>
  );
}