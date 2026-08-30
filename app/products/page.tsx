"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";

const products = [
  {
    name: "Bhajani Chakli",
    description:
      "Traditional crispy homemade chakli made with authentic bhajani.",
    price: "₹180 / 250g",
    image: "/products/chakli.jpg",
  },
  {
    name: "Special Ladoo",
    description:
      "Fresh homemade ladoo prepared with traditional ingredients.",
    price: "₹250 / box",
    image: "/products/ladoo.jpg",
  },
  {
    name: "Diwali Faral",
    description:
      "A delicious collection of traditional homemade festive snacks.",
    price: "₹500 / box",
    image: "/products/faral.jpg",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* NAVBAR */}

      <header className="bg-[#24120f] text-white sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <Link
            href="/"
            className="text-xl sm:text-2xl font-extrabold"
          >
            Morya Gruh Udyog
          </Link>

          <div className="flex items-center gap-5">

            <Link
              href="/"
              className="text-sm font-semibold text-white/80 hover:text-white transition"
            >
              Home
            </Link>

            <Link
              href="/cart"
              className="text-sm font-semibold text-white/80 hover:text-white transition"
            >
              🛒 Cart
            </Link>

          </div>

        </div>

      </header>


      {/* HERO */}

      <section className="bg-[#7b1e1e] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">

          <p className="text-[#d4a017] uppercase tracking-[0.25em] text-sm font-bold">
            Authentic • Homemade • Traditional
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-extrabold">
            Our Products
          </h1>

          <p className="max-w-2xl mx-auto mt-5 text-white/80 text-base sm:text-lg">
            Discover delicious homemade snacks and sweets
            prepared with traditional taste and quality
            ingredients.
          </p>

        </div>

      </section>


      {/* PRODUCTS */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {products.map((product) => (

            <ProductCard
              id="1"
              key={product.name}
              name={product.name}
              description={product.description}
              price={Number(product.price)}
              image={product.image}
            />

          ))}

        </div>

      </section>


      {/* CTA */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">

        <div className="bg-[#fff8e8] rounded-3xl p-8 sm:p-12 text-center">

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#7b1e1e]">
            Looking for something delicious?
          </h2>

          <p className="mt-3 text-gray-600">
            Explore our homemade collection and order
            your favourites today.
          </p>

          <Link
            href="/#products"
            className="inline-block mt-6 bg-[#7b1e1e] text-white px-8 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            Back to Home
          </Link>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-[#24120f] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 text-center">

          <p className="font-extrabold text-lg">
            Morya Gruh Udyog
          </p>

          <p className="text-sm text-white/50 mt-2">
            Homemade Snacks & Sweets
          </p>

        </div>

      </footer>

    </main>
  );
}