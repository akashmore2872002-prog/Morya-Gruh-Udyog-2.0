"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fff8e8]">

      {/* Decorative background */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#d4a017]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#7b1e1e]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        <div className="min-h-[620px] grid lg:grid-cols-2 items-center gap-10 py-12 lg:py-16">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            <p className="inline-block bg-[#7b1e1e]/10 text-[#7b1e1e] px-4 py-2 rounded-full text-sm font-bold tracking-wide">
              AUTHENTIC • HOMEMADE • TRADITIONAL
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#7b1e1e] leading-[1.05]">
              Taste the
              <span className="block text-[#d4a017]">
                Tradition
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Authentic Maharashtrian homemade snacks and sweets,
              lovingly prepared with traditional recipes and
              quality ingredients.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">

              <Link
                href="/#products"
                className="inline-flex items-center justify-center bg-[#7b1e1e] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#5e1515] transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                Shop Now
                <span className="ml-2">→</span>
              </Link>

              <Link
                href="/#categories"
                className="inline-flex items-center justify-center border-2 border-[#7b1e1e] text-[#7b1e1e] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#7b1e1e] hover:text-white transition-all duration-300"
              >
                Explore Categories
              </Link>

            </div>

            {/* Trust points */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">

              <div className="text-center lg:text-left">
                <div className="text-2xl">🏠</div>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-gray-700">
                  Homemade
                </p>
              </div>

              <div className="text-center lg:text-left">
                <div className="text-2xl">🌾</div>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-gray-700">
                  Quality Ingredients
                </p>
              </div>

              <div className="text-center lg:text-left">
                <div className="text-2xl">❤️</div>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-gray-700">
                  Made With Love
                </p>
              </div>

            </div>

          </div>


          {/* RIGHT IMAGE */}
          <div className="relative">

            {/* Main image container */}
            <div className="relative mx-auto w-full max-w-[600px] aspect-square">

              {/* Decorative circle */}
              <div className="absolute inset-5 sm:inset-8 rounded-full bg-[#d4a017]/20" />

              <div className="absolute inset-10 sm:inset-14 rounded-full bg-[#7b1e1e]/10" />

              {/* Product image */}
              <div className="absolute inset-0 rounded-[40px] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">

                <Image
                  src="/products/faral.jpg"
                  alt="Morya Gruh Udyog traditional homemade food"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              </div>


              {/* Floating card */}
              <div className="absolute left-0 bottom-8 sm:bottom-12 bg-white rounded-2xl shadow-xl px-4 sm:px-6 py-4">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-full bg-[#fff8e8] flex items-center justify-center text-xl">
                    ⭐
                  </div>

                  <div>
                    <p className="font-bold text-[#7b1e1e]">
                      Traditional Taste
                    </p>

                    <p className="text-xs text-gray-500">
                      Made with care
                    </p>
                  </div>

                </div>

              </div>


              {/* Floating offer */}
              <div className="absolute right-0 top-8 sm:top-12 bg-[#7b1e1e] text-white rounded-2xl shadow-xl px-4 sm:px-5 py-4 text-center">

                <p className="text-xs uppercase tracking-wider opacity-80">
                  Discover
                </p>

                <p className="text-lg font-extrabold">
                  Morya
                </p>

                <p className="text-xs opacity-80">
                  Gruh Udyog
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}