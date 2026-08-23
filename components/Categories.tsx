"use client";

import Link from "next/link";

const categories = [
  {
    name: "Chakli",
    description: "Crispy traditional homemade chakli",
    image: "/products/chakli.jpg",
    category: "Chakli",
  },
  {
    name: "Ladoo",
    description: "Fresh and delicious homemade ladoo",
    image: "/products/ladoo.jpg",
    category: "Ladoo",
  },
  {
    name: "Diwali Faral",
    description: "Traditional festive favourites",
    image: "/products/faral.jpg",
    category: "Faral",
  },
  {
    name: "Special Snacks",
    description: "Authentic homemade Maharashtrian snacks",
    image: "/products/chakli.jpg",
    category: "Snacks",
  },
];

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#fff8e8] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
    >

      {/* =========================
          DECORATIVE BACKGROUND
      ========================= */}

      <div className="absolute -top-24 -right-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#d4a017]/10 blur-3xl pointer-events-none" />

      <div className="absolute -bottom-24 -left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#7b1e1e]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* =========================
            HEADING
        ========================= */}

        <div className="text-center mb-9 sm:mb-11 lg:mb-12">

          <p className="text-[#d4a017] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-xs sm:text-sm">
            Explore Our Collection
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e] mt-2 sm:mt-3 leading-tight">
            Shop by Category
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg leading-relaxed px-2">
            Discover authentic homemade favourites prepared with
            traditional taste and quality ingredients.
          </p>

        </div>


        {/* =========================
            CATEGORY GRID
        ========================= */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">

          {categories.map((category) => (

            <Link
              key={category.name}
              href={`/?category=${encodeURIComponent(
                category.category
              )}#products`}
              className="group block h-full"
            >

              <div className="h-full bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-[#ead9ad]/40 transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]">

                {/* =========================
                    IMAGE
                ========================= */}

                <div className="relative h-40 xs:h-44 sm:h-52 lg:h-56 overflow-hidden">

                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Dark overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  {/* Category name */}

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">

                    <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white leading-tight">
                      {category.name}
                    </h3>

                  </div>

                </div>


                {/* =========================
                    CONTENT
                ========================= */}

                <div className="p-3 sm:p-5">

                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed min-h-[48px] sm:min-h-[48px]">
                    {category.description}
                  </p>

                  <div className="mt-3 sm:mt-4 flex items-center justify-between">

                    <span className="text-sm sm:text-base text-[#7b1e1e] font-extrabold group-hover:text-[#d4a017] transition-colors">
                      Explore
                    </span>

                    <span className="text-lg sm:text-xl text-[#7b1e1e] group-hover:text-[#d4a017] group-hover:translate-x-1 transition-all">
                      →
                    </span>

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}