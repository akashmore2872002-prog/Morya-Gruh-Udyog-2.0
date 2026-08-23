"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🏡",
    title: "Homemade Goodness",
    description:
      "Prepared with the warmth and care of traditional homemade recipes.",
  },
  {
    icon: "🌾",
    title: "Quality Ingredients",
    description:
      "We focus on carefully selected ingredients for authentic taste and quality.",
  },
  {
    icon: "✨",
    title: "Freshly Prepared",
    description:
      "Our products are prepared with freshness and taste in mind.",
  },
  {
    icon: "❤️",
    title: "Traditional Taste",
    description:
      "Authentic flavours inspired by Maharashtra's food traditions.",
  },
  {
    icon: "📦",
    title: "Careful Packaging",
    description:
      "Products are packed carefully so they reach your home in great condition.",
  },
  {
    icon: "📱",
    title: "Easy Ordering",
    description:
      "Simple ordering with convenient delivery and direct WhatsApp confirmation.",
  },
];

const highlights = [
  {
    value: "100%",
    label: "Homemade Food",
  },
  {
    value: "Fresh",
    label: "Prepared With Care",
  },
  {
    value: "WhatsApp",
    label: "Easy Ordering",
  },
  {
    value: "💗",
    label: "Made With Love",
  },
];

export default function WhyChooseMorya() {
  return (
    <section
      id="why-morya"
      className="relative overflow-hidden bg-[#f7efe2] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">

        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#7b1e1e]/10 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#d4a017]/10 blur-3xl"
        />

        {/* Decorative circles */}

        <div className="absolute right-[8%] top-12 h-16 w-16 rounded-full border border-[#d4a017]/20 sm:h-24 sm:w-24" />

        <div className="absolute bottom-16 left-[5%] h-20 w-20 rounded-full border border-[#7b1e1e]/10 sm:h-28 sm:w-28" />

      </div>


      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-6xl">


        {/* =================================================
            HEADING
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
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
            duration: 0.7,
            ease: "easeOut",
          }}
          className="text-center"
        >

          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#b88a1a] sm:text-sm">
            The Morya Difference
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#4a211a] sm:text-4xl md:text-5xl">
            Why Choose Morya?
          </h2>

          {/* Gold divider */}

          <div className="mt-5 flex items-center justify-center gap-3">

            <span className="h-px w-12 bg-[#d4a017]/50 sm:w-20" />

            <span className="text-lg text-[#d4a017]">
              ✦
            </span>

            <span className="h-px w-12 bg-[#d4a017]/50 sm:w-20" />

          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-[#6c625d] sm:text-base">
            From traditional recipes to careful packaging, every
            part of the Morya experience is made with care.
          </p>

        </motion.div>


        {/* =================================================
            FEATURE CARDS
        ================================================== */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (

            <motion.div
              key={feature.title}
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
                amount: 0.15,
              }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -7,
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#dfd2c2] bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#d4a017]/40 hover:shadow-xl sm:p-6"
            >

              {/* Card glow */}

              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#d4a017]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />


              {/* Icon */}

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 4,
                }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7e5] text-2xl shadow-sm"
              >
                {feature.icon}
              </motion.div>


              {/* Title */}

              <h3 className="relative mt-5 text-lg font-extrabold text-[#4a211a]">
                {feature.title}
              </h3>


              {/* Description */}

              <p className="relative mt-2 text-sm leading-6 text-[#716863]">
                {feature.description}
              </p>


              {/* Bottom gold line */}

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#d4a017] transition-all duration-500 group-hover:w-full" />

            </motion.div>

          ))}

        </div>


        {/* =================================================
            HIGHLIGHTS
        ================================================== */}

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
            amount: 0.25,
          }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
          className="mt-8 overflow-hidden rounded-3xl bg-[#4a211a] shadow-xl"
        >

          <div className="grid grid-cols-2 sm:grid-cols-4">

            {highlights.map((item, index) => (

              <motion.div
                key={item.label}
                whileHover={{
                  backgroundColor: "rgba(212,160,23,0.10)",
                }}
                className={`flex min-h-[90px] flex-col items-center justify-center px-3 py-5 text-center ${
                  index !== highlights.length - 1
                    ? "border-b border-white/10 sm:border-b-0 sm:border-r"
                    : ""
                } ${
                  index === 0
                    ? "border-r"
                    : ""
                }`}
              >

                <div className="text-base font-extrabold text-[#f5d98a] sm:text-lg">
                  {item.value}
                </div>

                <p className="mt-1 text-[10px] font-medium text-white/70 sm:text-xs">
                  {item.label}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>


        {/* =================================================
            WHATSAPP MESSAGE
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="mt-6 text-center"
        >

          <p className="text-xs text-[#756b65] sm:text-sm">

            📱{" "}

            <span className="font-bold text-[#7b1e1e]">
              Order directly on WhatsApp
            </span>

            {" "}— no online payment required.

          </p>

        </motion.div>

      </div>

    </section>
  );
}