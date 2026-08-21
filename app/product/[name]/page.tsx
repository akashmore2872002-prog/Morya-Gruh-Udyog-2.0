"use client";

import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  priceText: string;
  image: string;
}

const products: Product[] = [
  {
    id: "bhajani-chakli",
    name: "Bhajani Chakli",
    description:
      "Traditional crispy homemade chakli prepared with authentic Maharashtrian flavours and quality ingredients.",
    price: 180,
    priceText: "₹180 / 250g",
    image: "/products/chakli.jpg",
  },
  {
    id: "special-ladoo",
    name: "Special Ladoo",
    description:
      "Fresh homemade ladoo prepared with traditional ingredients and delicious authentic taste.",
    price: 250,
    priceText: "₹250 / box",
    image: "/products/ladoo.jpg",
  },
  {
    id: "diwali-faral",
    name: "Diwali Faral",
    description:
      "Traditional festive Maharashtrian faral made fresh with homemade taste and quality ingredients.",
    price: 500,
    priceText: "₹500 / box",
    image: "/products/faral.jpg",
  },
];

export default function ProductPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = use(params);

  const productName = decodeURIComponent(name);

  const product = products.find(
    (item) =>
      item.name.toLowerCase() ===
      productName.toLowerCase()
  );

  const { addToCart } = useCart();

  const [quantity, setQuantity] =
    useState(1);

  const [added, setAdded] =
    useState(false);

  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#fffdf8] px-5">

        <div className="text-center">

          <div className="text-6xl">
            🛒
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[#7b1e1e]">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            Sorry, we could not find this product.
          </p>

          <Link
            href="/#products"
            className="inline-block mt-6 bg-[#7b1e1e] text-white px-6 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            ← Back to Products
          </Link>

        </div>

      </main>
    );
  }

  const increaseQuantity = () => {
    setQuantity(
      (current) => current + 1
    );
  };

  const decreaseQuantity = () => {
    setQuantity(
      (current) =>
        Math.max(1, current - 1)
    );
  };

  const handleAddToCart = () => {
    /*
     * IMPORTANT:
     *
     * CartItem requires an id.
     *
     * We now use the stable product.id
     * instead of Date.now().
     */

addToCart({
  id: product.name,
  name: product.name,
  price: product.price,
  image: product.image,
  quantity,
});

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#fffdf8]">

      {/* HEADER */}

      <section className="bg-[#7b1e1e] text-white py-10 px-5">

        <div className="max-w-7xl mx-auto">

          <Link
            href="/#products"
            className="inline-block text-white/80 hover:text-white mb-5"
          >
            ← Back to Products
          </Link>

          <p className="text-[#f1c453] font-semibold uppercase tracking-widest text-sm">
            Morya Gruh Udyog
          </p>

          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">
            {product.name}
          </h1>

        </div>

      </section>


      {/* PRODUCT DETAILS */}

      <section className="max-w-6xl mx-auto px-5 py-12">

        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* PRODUCT IMAGE */}

          <div className="relative h-[400px] md:h-[550px]">

            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

          </div>


          {/* PRODUCT INFORMATION */}

          <div className="p-7 md:p-10 flex flex-col justify-center">

            <p className="text-sm font-semibold text-[#d4a017] uppercase tracking-widest">
              Homemade Maharashtrian Special
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#7b1e1e] mt-3">
              {product.name}
            </h2>

            <p className="text-gray-600 leading-relaxed mt-5">
              {product.description}
            </p>


            {/* PRICE */}

            <p className="text-3xl font-extrabold text-[#d4a017] mt-6">
              {product.priceText}
            </p>


            {/* QUANTITY */}

            <div className="mt-7">

              <p className="font-bold text-gray-700 mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-gray-200 rounded-full w-fit overflow-hidden">

                <button
                  type="button"
                  onClick={
                    decreaseQuantity
                  }
                  className="w-12 h-12 text-xl font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
                >
                  −
                </button>

                <span className="w-14 text-center font-bold text-lg">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={
                    increaseQuantity
                  }
                  className="w-12 h-12 text-xl font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
                >
                  +
                </button>

              </div>

            </div>


            {/* ADD TO CART */}

            <button
              type="button"
              onClick={
                handleAddToCart
              }
              className={`w-full mt-7 py-4 rounded-full font-bold text-lg transition ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-[#7b1e1e] text-white hover:bg-[#5e1515]"
              }`}
            >
              {added
                ? "✓ Added to Cart"
                : "🛒 Add to Cart"}
            </button>


            {/* BUY NOW */}

            <Link
              href={`/order?product=${encodeURIComponent(
                product.name
              )}&price=${product.price}&quantity=${quantity}`}
              className="block w-full mt-4 py-4 rounded-full border-2 border-[#7b1e1e] text-[#7b1e1e] text-center font-bold text-lg hover:bg-[#7b1e1e] hover:text-white transition"
            >
              Buy Now
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}