"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#f7efe2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[#d4a017]/10 blur-3xl sm:-left-32 sm:-top-32 sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-[#5b2c22]/10 blur-3xl sm:-bottom-32 sm:-right-32 sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute right-[8%] top-10 h-12 w-12 rounded-full border border-[#d4a017]/20 sm:h-16 sm:w-16" />

      <div className="pointer-events-none absolute bottom-10 left-[6%] h-14 w-14 rounded-full border border-[#7b1e1e]/10 sm:h-20 sm:w-20" />

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto w-full max-w-5xl">

        {/* HEADING */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b88a1a] sm:text-sm sm:tracking-[0.2em]">
            Our Story
          </p>

          <h2 className="mt-2 break-words text-3xl font-extrabold leading-tight text-[#4a211a] sm:mt-3 sm:text-4xl md:text-5xl">
            About Morya Gruh Udyog
          </h2>

          <div className="mt-4 flex items-center justify-center gap-2 sm:mt-5 sm:gap-3">

            <span className="h-px w-10 bg-[#d4a017]/50 sm:w-20" />

            <span className="text-lg text-[#d4a017] sm:text-xl">
              ✦
            </span>

            <span className="h-px w-10 bg-[#d4a017]/50 sm:w-20" />

          </div>
        </motion.div>

        {/* STORY CARD */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            delay: 0.1,
          }}
          className="mt-8 w-full overflow-hidden rounded-2xl border border-[#d4a017]/20 bg-white/80 p-5 shadow-[0_20px_60px_rgba(74,33,26,0.08)] backdrop-blur-sm sm:mt-12 sm:rounded-3xl sm:p-8 lg:p-12"
        >
          {/* STORY */}

          <p className="mx-auto max-w-3xl break-words text-center text-sm leading-6 text-[#5c514c] sm:text-lg sm:leading-relaxed lg:text-xl">
            Morya Gruh Udyog brings you traditional homemade snacks
            prepared with authentic taste, quality ingredients and
            lots of love.
          </p>

          <p className="mx-auto mt-4 max-w-3xl break-words text-center text-sm leading-6 text-[#5c514c] sm:mt-5 sm:text-lg sm:leading-relaxed lg:text-xl">
            Our goal is to provide fresh and delicious homemade food
            for every occasion.
          </p>

          {/* VALUES */}

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#eadfce] pt-7 sm:mt-10 sm:gap-6 sm:pt-8 md:grid-cols-3">

            {/* QUALITY */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="min-w-0 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7e5] text-xl sm:h-14 sm:w-14 sm:text-2xl">
                🌾
              </div>

              <h3 className="mt-3 break-words text-sm font-extrabold leading-5 text-[#4a211a] sm:mt-4 sm:text-base">
                Quality Ingredients
              </h3>

              <p className="mt-2 break-words text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                Carefully selected ingredients for authentic taste.
              </p>
            </motion.div>

            {/* HOMEMADE */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="min-w-0 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7e5] text-xl sm:h-14 sm:w-14 sm:text-2xl">
                🏠
              </div>

              <h3 className="mt-3 break-words text-sm font-extrabold leading-5 text-[#4a211a] sm:mt-4 sm:text-base">
                Homemade
              </h3>

              <p className="mt-2 break-words text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                Traditional recipes prepared with care.
              </p>
            </motion.div>

            {/* LOVE */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="col-span-2 min-w-0 text-center md:col-span-1"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7e5] text-xl sm:h-14 sm:w-14 sm:text-2xl">
                ❤️
              </div>

              <h3 className="mt-3 break-words text-sm font-extrabold leading-5 text-[#4a211a] sm:mt-4 sm:text-base">
                Made With Love
              </h3>

              <p className="mx-auto mt-2 max-w-xs break-words text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                Every product is prepared with passion and care.
              </p>
            </motion.div>

          </div>
        </motion.div>

        {/* TAGLINE */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
            delay: 0.3,
          }}
          className="mt-6 px-2 text-center sm:mt-8"
        >
          <p className="break-words text-xs font-semibold leading-5 text-[#7b1e1e] sm:text-sm md:text-base">
            Traditional Taste • Homemade Goodness • Made With Love
          </p>
        </motion.div>

      </div>
    </section>
  );
}