"use client";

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

        <div className="flex min-h-[520px] items-center justify-center py-12 sm:min-h-[580px] sm:py-16 lg:min-h-[620px] lg:py-20">

          {/* =====================================================
              HERO CONTENT
          ===================================================== */}

          <div className="w-full max-w-4xl text-center">

            {/* BADGE */}

            <p className="inline-flex max-w-full items-center justify-center rounded-full bg-[#7b1e1e]/10 px-3 py-1.5 text-[9px] font-bold tracking-[0.08em] text-[#7b1e1e] sm:px-4 sm:py-2 sm:text-sm sm:tracking-wide">
              AUTHENTIC • HOMEMADE • TRADITIONAL
            </p>


            {/* HEADING */}

            <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.02] text-[#7b1e1e] sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">

              Taste the

              <span className="mt-1 block text-[#d4a017]">
                Tradition
              </span>

            </h1>


            {/* DESCRIPTION */}

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-gray-600 sm:mt-6 sm:text-lg sm:leading-relaxed lg:text-xl">

              Authentic Maharashtrian homemade snacks and sweets,
              lovingly prepared with traditional recipes and
              quality ingredients.

            </p>


            {/* =====================================================
                BUTTONS
            ===================================================== */}

            <div className="mx-auto mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">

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

            <div className="mx-auto mt-8 grid w-full max-w-lg grid-cols-3 gap-2 sm:mt-10 sm:gap-3">

              {/* HOMEMADE */}

              <div className="flex flex-col items-center text-center">

                <div className="text-xl sm:text-2xl">
                  🏠
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Homemade
                </p>

              </div>


              {/* INGREDIENTS */}

              <div className="flex flex-col items-center text-center">

                <div className="text-xl sm:text-2xl">
                  🌾
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Quality Ingredients
                </p>

              </div>


              {/* LOVE */}

              <div className="flex flex-col items-center text-center">

                <div className="text-xl sm:text-2xl">
                  ❤️
                </div>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-gray-700 sm:text-sm">
                  Made With Love
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}