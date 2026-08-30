"use client";

import Link from "next/link";

const categories = [
  {
    name: "Chakli",
    description:
      "Crispy traditional homemade chakli",
    image:
      "/products/Bhajani%20Chakli.jpg",
    category: "Chakli",
  },
  {
    name: "Ladoo",
    description:
      "Fresh and delicious homemade ladoo",
    image:
      "/products/Besan%20Ladoos.jpg",
    category: "Ladoo",
  },
  {
    name: "Diwali Faral",
    description:
      "Traditional festive favourites",
    image:
      "/products/Homemade%20Faral%20Thali.jpg",
    category: "Faral",
  },
];

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#fff8e8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#d4a017]/10 blur-3xl sm:-right-32 sm:-top-32 sm:h-80 sm:w-80" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#7b1e1e]/10 blur-3xl sm:-bottom-32 sm:-left-32 sm:h-80 sm:w-80" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* HEADING */}

        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-11 lg:mb-12">

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4a017] sm:text-sm sm:tracking-[0.2em]">
            Explore Our Collection
          </p>

          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#7b1e1e] sm:mt-3 sm:text-4xl md:text-5xl">
            Shop by Category
          </h2>

          <p className="mx-auto mt-3 max-w-2xl px-2 text-sm leading-6 text-gray-600 sm:mt-4 sm:text-base sm:leading-relaxed lg:text-lg">
            Discover authentic homemade favourites prepared with
            traditional taste and quality ingredients.
          </p>

        </div>

        {/* CATEGORY GRID */}

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

          {categories.map((category) => (

            <Link
              key={category.name}
              href={`/?category=${encodeURIComponent(
                category.category
              )}#products`}
              className="group block min-w-0 h-full"
            >

              <div className="h-full overflow-hidden rounded-2xl border border-[#ead9ad]/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98] sm:rounded-3xl">

                {/* IMAGE */}

                <div className="relative h-52 w-full overflow-hidden bg-[#fff8e8] sm:h-56 lg:h-64">

                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src =
                        "/products/Bhajani%20Chakli.jpg";
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">

                    <h3 className="break-words text-xl font-extrabold leading-tight text-white sm:text-2xl">
                      {category.name}
                    </h3>

                  </div>

                </div>

                {/* CONTENT */}

                <div className="p-4 sm:p-5">

                  <p className="min-h-[48px] break-words text-sm leading-6 text-gray-600 sm:text-base">
                    {category.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between sm:mt-4">

                    <span className="text-sm font-extrabold text-[#7b1e1e] transition-colors group-hover:text-[#d4a017] sm:text-base">
                      Explore
                    </span>

                    <span className="text-lg text-[#7b1e1e] transition-all group-hover:translate-x-1 group-hover:text-[#d4a017] sm:text-xl">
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