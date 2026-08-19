"use client";

import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    title: "Diwali Faral",
    subtitle: "Celebrate with traditional homemade favourites",
    image: "/products/faral.jpg",
    button: "Explore Faral",
  },
  {
    title: "Special Ladoo",
    subtitle: "Sweet moments made extra special",
    image: "/products/ladoo.jpg",
    button: "Explore Ladoo",
  },
  {
    title: "Chakli",
    subtitle: "Crispy, crunchy and full of traditional flavour",
    image: "/products/chakli.jpg",
    button: "Explore Chakli",
  },
];

export default function FestivalCollection() {
  return (
    <section
      id="collections"
      className="bg-[#fff8e8] py-16 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-[#d4a017] font-semibold uppercase tracking-[0.2em] text-sm">
            Made For Special Moments
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e]">
            Festival & Gift Collection
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Share the taste of tradition with family and friends.
            Discover our homemade favourites for every celebration.
          </p>

        </div>


        {/* Collection Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {collections.map((collection) => (

            <div
              key={collection.title}
              className="group relative overflow-hidden rounded-3xl min-h-[420px] shadow-lg"
            >

              {/* Image */}
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />


              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />


              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">

                <p className="text-[#f4d477] text-sm font-semibold uppercase tracking-wider">
                  Morya Collection
                </p>

                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                  {collection.title}
                </h3>

                <p className="mt-2 text-white/85 text-sm sm:text-base">
                  {collection.subtitle}
                </p>

                <Link
                  href="/#products"
                  className="inline-flex mt-5 bg-white text-[#7b1e1e] px-5 py-2.5 rounded-full font-bold hover:bg-[#f4d477] transition"
                >
                  {collection.button}
                  <span className="ml-2">→</span>
                </Link>

              </div>

            </div>

          ))}

        </div>


        {/* Gift Banner */}
        <div className="mt-8 relative overflow-hidden rounded-3xl bg-[#7b1e1e] text-white">

          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#d4a017]/20" />

          <div className="relative px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="text-center md:text-left">

              <p className="text-[#f4d477] font-semibold uppercase tracking-wider text-sm">
                Perfect For Gifting
              </p>

              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Share Homemade Happiness ❤️
              </h3>

              <p className="mt-2 text-white/80 max-w-xl">
                Create memorable moments with traditional Morya
                snacks and sweets for your loved ones.
              </p>

            </div>


            <Link
              href="/#products"
              className="shrink-0 bg-white text-[#7b1e1e] px-7 py-3 rounded-full font-bold hover:bg-[#f4d477] transition"
            >
              Shop Gifts →
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}