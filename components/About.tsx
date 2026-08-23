"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f7efe2] px-5 sm:px-8 py-16 sm:py-20 lg:py-24"
    >
      {/* =========================
          DECORATIVE BACKGROUND
      ========================= */}

      <div className="absolute -top-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#d4a017]/10 blur-3xl" />

      <div className="absolute -bottom-32 -right-32 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#5b2c22]/10 blur-3xl" />

      {/* Subtle decorative circles */}

      <div className="absolute top-10 right-[10%] w-16 h-16 rounded-full border border-[#d4a017]/20" />

      <div className="absolute bottom-10 left-[8%] w-20 h-20 rounded-full border border-[#7b1e1e]/10" />


      {/* =========================
          CONTENT
      ========================= */}

      <div className="relative max-w-5xl mx-auto">

        {/* Small heading */}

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
          className="text-center"
        >

          <p className="text-[#b88a1a] font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">
            Our Story
          </p>


          {/* Heading */}

          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#4a211a]">
            About Morya Gruh Udyog
          </h2>


          {/* Gold divider */}

          <div className="mt-5 flex items-center justify-center gap-3">

            <span className="h-px w-12 sm:w-20 bg-[#d4a017]/50" />

            <span className="text-[#d4a017] text-xl">
              ✦
            </span>

            <span className="h-px w-12 sm:w-20 bg-[#d4a017]/50" />

          </div>

        </motion.div>


        {/* =========================
            STORY CARD
        ========================= */}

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
          className="mt-10 sm:mt-12 bg-white/80 backdrop-blur-sm rounded-3xl border border-[#d4a017]/20 shadow-[0_20px_60px_rgba(74,33,26,0.08)] p-6 sm:p-8 lg:p-12"
        >

          <p className="text-base sm:text-lg lg:text-xl text-[#5c514c] text-center leading-relaxed max-w-3xl mx-auto">
            Morya Gruh Udyog brings you traditional homemade snacks
            prepared with authentic taste, quality ingredients and
            lots of love.
          </p>


          <p className="mt-5 text-base sm:text-lg lg:text-xl text-[#5c514c] text-center leading-relaxed max-w-3xl mx-auto">
            Our goal is to provide fresh and delicious homemade food
            for every occasion.
          </p>


          {/* =========================
              VALUES
          ========================= */}

          <div className="mt-10 pt-8 border-t border-[#eadfce] grid grid-cols-1 sm:grid-cols-3 gap-6">

            {/* Fresh */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="text-center"
            >

              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#fff7e5] flex items-center justify-center text-2xl">
                🌾
              </div>

              <h3 className="mt-4 font-extrabold text-[#4a211a]">
                Quality Ingredients
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Carefully selected ingredients for authentic taste.
              </p>

            </motion.div>


            {/* Homemade */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="text-center"
            >

              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#fff7e5] flex items-center justify-center text-2xl">
                🏠
              </div>

              <h3 className="mt-4 font-extrabold text-[#4a211a]">
                Homemade
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Traditional recipes prepared with care.
              </p>

            </motion.div>


            {/* Love */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="text-center"
            >

              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#fff7e5] flex items-center justify-center text-2xl">
                ❤️
              </div>

              <h3 className="mt-4 font-extrabold text-[#4a211a]">
                Made With Love
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Every product is prepared with passion and care.
              </p>

            </motion.div>

          </div>

        </motion.div>


        {/* =========================
            BOTTOM TAGLINE
        ========================= */}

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
          className="mt-8 text-center"
        >

          <p className="text-sm sm:text-base font-semibold text-[#7b1e1e]">
            Traditional Taste • Homemade Goodness • Made With Love
          </p>

        </motion.div>

      </div>

    </section>
  );
}