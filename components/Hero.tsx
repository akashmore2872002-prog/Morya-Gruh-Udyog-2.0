"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fff8e8]">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#d4a017]/10 blur-3xl sm:-top-32 sm:-right-32 sm:h-80 sm:w-80" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#7b1e1e]/10 blur-3xl sm:-bottom-32 sm:-left-32 sm:h-80 sm:w-80" />

      {/* Decorative dots */}

      <div className="pointer-events-none absolute top-20 left-[7%] h-2 w-2 rounded-full bg-[#d4a017]/30 sm:h-3 sm:w-3" />

      <div className="pointer-events-none absolute top-[45%] right-[4%] h-3 w-3 rounded-full bg-[#7b1e1e]/20 sm:h-4 sm:w-4" />

      <div className="pointer-events-none absolute bottom-16 left-[10%] h-2 w-2 rounded-full bg-[#d4a017]/40" />


      {/* MAIN CONTAINER */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid items-center gap-10 py-8 sm:gap-12 sm:py-12 lg:min-h-[620px] lg:grid-cols-2 lg:gap-14 lg:py-16">


          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}

          <div className="order-1 text-center lg:text-left">

            {/* Badge */}

            <p className="inline-flex max-w-full items-center justify-center rounded-full bg-[#7b1e1e]/10 px-3 py-1.5 text-[9px] font-bold tracking-[0.08em] text-[#7b1e1e] sm:px-4 sm:py-2 sm:text-sm sm:tracking-wide">
              AUTHENTIC • HOMEMADE • TRADITIONAL
            </p>


            {/* Heading */}

            <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.02] text-[#7b1e1e] sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">

              Taste the

              <span className="mt-1 block text-[#d4a017]">
                Tradition
              </span>

            </h1>


            {/* Description */}

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-gray-600 sm:mt-6 sm:text-lg sm:leading-relaxed lg:mx-0 lg:text-xl">

              Authentic Maharashtrian homemade snacks and sweets,
              lovingly prepared with traditional recipes and
              quality ingredients.

            </p>


            {/* =====================================================
                BUTTONS
            ===================================================== */}

            <div className="mx-auto mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 lg:mx-0 lg:justify-start">

              <Link
                href="/#products"
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#7b1e1e] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#5e1515] sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
              >
                Shop Now

                <span className="ml-2">
                  →
                </span>
              </Link>


              <Link
                href="/#categories"
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full border-2 border-[#7b1e1e] px-6 py-3.5 text-base font-bold text-[#7b1e1e] transition-all duration-300 hover:bg-[#7b1e1e] hover:text-white sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
              >
                Explore Categories
              </Link>

            </div>


            {/* =====================================================
                TRUST POINTS
            ===================================================== */}

            <div className="mx-auto mt-8 grid w-full max-w-sm grid-cols-3 gap-2 sm:mt-10 sm:max-w-lg sm:gap-3 lg:mx-0">

              {/* Homemade */}

              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                <div className="text-xl sm:text-2xl">
                  🏠
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Homemade
                </p>

              </div>


              {/* Ingredients */}

              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                <div className="text-xl sm:text-2xl">
                  🌾
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Quality Ingredients
                </p>

              </div>


              {/* Love */}

              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                <div className="text-xl sm:text-2xl">
                  ❤️
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Made With Love
                </p>

              </div>

            </div>

          </div>


          {/* =====================================================
              RIGHT IMAGE
          ===================================================== */}

          <div className="relative order-2 mt-1 sm:mt-3 lg:mt-0">

            <div className="relative mx-auto w-[88%] max-w-[560px] sm:w-full">


              {/* IMAGE AREA */}

              <div className="relative aspect-square">

                {/* Decorative circles */}

                <div className="absolute inset-2 rounded-full bg-[#d4a017]/20 sm:inset-5 lg:inset-8" />

                <div className="absolute inset-6 rounded-full bg-[#7b1e1e]/10 sm:inset-10 lg:inset-14" />


                {/* Product image */}

                <div className="absolute inset-0 overflow-hidden rounded-[24px] shadow-2xl rotate-1 transition-transform duration-500 sm:rounded-[36px] sm:rotate-2 lg:rounded-[40px]">

                  <Image
                    src="/products/faral.jpg"
                    alt="Morya Gruh Udyog traditional homemade food"
                    fill
                    priority
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 80vw, 50vw"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                </div>


                {/* =================================================
                    TRADITION CARD
                ================================================= */}

                <div className="absolute bottom-3 left-[-10px] rounded-xl bg-white px-2.5 py-2.5 shadow-xl sm:bottom-7 sm:left-0 sm:rounded-2xl sm:px-5 sm:py-4 lg:bottom-12">

                  <div className="flex items-center gap-2 sm:gap-3">

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff8e8] text-base sm:h-11 sm:w-11 sm:text-xl">
                      ⭐
                    </div>

                    <div>

                      <p className="text-[10px] font-bold text-[#7b1e1e] sm:text-base">
                        Traditional Taste
                      </p>

                      <p className="text-[8px] text-gray-500 sm:text-xs">
                        Made with care
                      </p>

                    </div>

                  </div>

                </div>


                {/* =================================================
                    MORYA CARD
                ================================================= */}

                <div className="absolute right-[-10px] top-3 rounded-xl bg-[#7b1e1e] px-2.5 py-2.5 text-center text-white shadow-xl sm:right-0 sm:top-7 sm:rounded-2xl sm:px-5 sm:py-4 lg:top-12">

                  <p className="text-[8px] uppercase tracking-wider opacity-80 sm:text-xs">
                    Discover
                  </p>

                  <p className="text-sm font-extrabold sm:text-lg">
                    Morya
                  </p>

                  <p className="text-[8px] opacity-80 sm:text-xs">
                    Gruh Udyog
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}