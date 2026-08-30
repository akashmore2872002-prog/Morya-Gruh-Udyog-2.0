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
      className="relative w-full overflow-hidden bg-[#f7efe2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* BACKGROUND */}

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
          className="absolute -left-24 top-16 h-56 w-56 rounded-full bg-[#7b1e1e]/10 blur-3xl sm:-left-32 sm:top-20 sm:h-72 sm:w-72"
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
          className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#d4a017]/10 blur-3xl sm:-bottom-32 sm:-right-32 sm:h-80 sm:w-80"
        />

        <div className="absolute right-[7%] top-10 h-12 w-12 rounded-full border border-[#d4a017]/20 sm:h-24 sm:w-24" />

        <div className="absolute bottom-12 left-[4%] h-14 w-14 rounded-full border border-[#7b1e1e]/10 sm:h-28 sm:w-28" />

      </div>

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto w-full max-w-6xl">

        {/* HEADING */}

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
          className="mx-auto max-w-3xl text-center"
        >

          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#b88a1a] sm:text-sm sm:tracking-[0.22em]">
            The Morya Difference
          </p>

          <h2 className="mt-2 break-words text-3xl font-extrabold tracking-tight text-[#4a211a] sm:mt-3 sm:text-4xl md:text-5xl">
            Why Choose Morya?
          </h2>

          <div className="mt-4 flex items-center justify-center gap-2 sm:mt-5 sm:gap-3">

            <span className="h-px w-10 bg-[#d4a017]/50 sm:w-20" />

            <span className="text-lg text-[#d4a017]">
              ✦
            </span>

            <span className="h-px w-10 bg-[#d4a017]/50 sm:w-20" />

          </div>

          <p className="mx-auto mt-4 max-w-2xl break-words px-1 text-sm leading-6 text-[#6c625d] sm:mt-5 sm:text-base">
            From traditional recipes to careful packaging, every
            part of the Morya experience is made with care.
          </p>

        </motion.div>

        {/* FEATURES */}

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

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
              className="group relative flex min-w-0 h-full flex-col overflow-hidden rounded-2xl border border-[#dfd2c2] bg-white/80 p-3.5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#d4a017]/40 hover:shadow-xl sm:rounded-3xl sm:p-6"
            >

              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#d4a017]/10 blur-2xl transition-transform duration-500 group-hover:scale-150 sm:-right-10 sm:-top-10 sm:h-28 sm:w-28" />

              {/* ICON */}

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 4,
                }}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff7e5] text-xl shadow-sm sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl"
              >
                {feature.icon}
              </motion.div>

              {/* TITLE */}

              <h3 className="relative mt-3 break-words text-sm font-extrabold leading-5 text-[#4a211a] sm:mt-5 sm:text-lg sm:leading-6">
                {feature.title}
              </h3>

              {/* DESCRIPTION */}

              <p className="relative mt-2 break-words text-xs leading-5 text-[#716863] sm:text-sm sm:leading-6">
                {feature.description}
              </p>

              {/* GOLD LINE */}

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#d4a017] transition-all duration-500 group-hover:w-full" />

            </motion.div>

          ))}

        </div>

        {/* HIGHLIGHTS */}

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
          className="mt-6 w-full overflow-hidden rounded-2xl bg-[#4a211a] shadow-xl sm:mt-8 sm:rounded-3xl"
        >

          <div className="grid grid-cols-2 sm:grid-cols-4">

            {highlights.map(
              (item, index) => (

                <motion.div
                  key={item.label}
                  whileHover={{
                    backgroundColor:
                      "rgba(212,160,23,0.10)",
                  }}
                  className={`flex min-h-[78px] min-w-0 flex-col items-center justify-center px-2 py-4 text-center sm:min-h-[90px] sm:px-3 sm:py-5 ${
                    index !==
                      highlights.length - 1
                      ? "border-r border-white/10"
                      : ""
                  } ${
                    index >= 2
                      ? "border-t border-white/10 sm:border-t-0"
                      : ""
                  }`}
                >

                  <div className="break-words text-xs font-extrabold text-[#f5d98a] sm:text-lg">
                    {item.value}
                  </div>

                  <p className="mt-1 break-words text-[9px] font-medium leading-4 text-white/70 sm:text-xs">
                    {item.label}
                  </p>

                </motion.div>

              )
            )}

          </div>

        </motion.div>

        {/* WHATSAPP */}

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
          className="mt-5 px-2 text-center sm:mt-6"
        >

          <p className="break-words text-xs leading-5 text-[#756b65] sm:text-sm">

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