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
      className="bg-[#fff8e8] py-16 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="text-[#d4a017] font-semibold uppercase tracking-[0.2em] text-sm">
            Explore Our Collection
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e] mt-2">
            Shop by Category
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 mt-4">
            Discover authentic homemade favourites prepared with
            traditional taste and quality ingredients.
          </p>

        </div>


        {/* Categories */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          {categories.map((category) => (

            <Link
              key={category.name}
              href={`/?category=${encodeURIComponent(
                category.category
              )}#products`}
              className="group"
            >

              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

                {/* Image */}

                <div className="relative h-48 sm:h-56 overflow-hidden">

                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4">

                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {category.name}
                    </h3>

                  </div>

                </div>


                {/* Content */}

                <div className="p-4 sm:p-5">

                  <p className="text-sm sm:text-base text-gray-600 min-h-[40px]">
                    {category.description}
                  </p>

                  <div className="mt-4 text-[#7b1e1e] font-bold group-hover:text-[#d4a017] transition">
                    Explore →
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