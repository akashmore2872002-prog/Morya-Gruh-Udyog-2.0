"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: "🛍️",
    title: "Choose Your Product",
    description:
      "Explore our homemade snacks and sweets and choose your favourites.",
  },
  {
    number: "02",
    icon: "🛒",
    title: "Add To Cart",
    description:
      "Select the quantity you want and add your products to your cart.",
  },
  {
    number: "03",
    icon: "📦",
    title: "Enter Your Details",
    description:
      "Enter your name, mobile number and complete delivery address.",
  },
  {
    number: "04",
    icon: "📱",
    title: "Confirm On WhatsApp",
    description:
      "Review your order and send the complete order details directly to Morya on WhatsApp.",
  },
];

export default function HowToOrder() {
  return (
    <section
      id="how-to-order"
      className="relative overflow-hidden bg-[#7b1e1e] py-14 sm:py-18 md:py-20 lg:py-24"
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ====================================================== */}

      <motion.div
        className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-white/5 blur-3xl sm:-left-32 sm:-top-32 sm:h-80 sm:w-80"
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -bottom-28 -right-24 h-64 w-64 rounded-full bg-[#d4a017]/10 blur-3xl sm:-bottom-40 sm:-right-32 sm:h-96 sm:w-96"
        animate={{
          x: [0, -25, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">

        {/* =================================================
            HEADER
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
            amount: 0.25,
          }}
          transition={{
            duration: 0.65,
            ease: "easeOut",
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            initial={{
              opacity: 0,
              letterSpacing: "0.05em",
            }}
            whileInView={{
              opacity: 1,
              letterSpacing: "0.18em",
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="text-[10px] font-extrabold uppercase text-[#f4d35e] sm:text-xs md:text-sm"
          >
            Simple & Convenient
          </motion.p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:mt-3 sm:text-4xl md:text-5xl">
            How To Order
          </h2>

          <motion.p
            initial={{
              opacity: 0,
              y: 10,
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
              delay: 0.15,
            }}
            className="mx-auto mt-3 max-w-xl px-2 text-sm leading-6 text-white/70 sm:mt-4 sm:text-base md:text-lg md:leading-7"
          >
            Enjoy your favourite Morya products in just a few simple steps.
          </motion.p>
        </motion.div>

        {/* =================================================
            STEPS
        ================================================== */}

        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative"
            >
              {/* ============================================
                  CONNECTING ARROW - DESKTOP ONLY
              ============================================= */}

              {index < steps.length - 1 && (
                <motion.div
                  initial={{
                    opacity: 0,
                    scaleX: 0,
                  }}
                  whileInView={{
                    opacity: 1,
                    scaleX: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.4,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.15,
                  }}
                  className="absolute -right-5 top-1/2 z-20 hidden -translate-y-1/2 origin-left lg:block"
                >
                  <motion.span
                    animate={{
                      x: [0, 5, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className="text-3xl font-bold text-[#f4d35e]"
                  >
                    →
                  </motion.span>
                </motion.div>
              )}

              {/* ============================================
                  CARD
              ============================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 35,
                  scale: 0.97,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  scale: 1.015,
                }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-colors sm:p-6"
              >
                {/* Card glow */}

                <motion.div
                  className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-white/10 blur-2xl sm:h-32 sm:w-32"
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                />

                {/* =================================================
                    TOP ROW
                ================================================== */}

                <div className="relative flex items-center justify-between">
                  <motion.span
                    initial={{
                      opacity: 0,
                      scale: 0.5,
                    }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.25 + index * 0.1,
                    }}
                    className="text-base font-extrabold text-[#f4d35e] sm:text-lg"
                  >
                    {step.number}
                  </motion.span>

                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      rotate: [0, 3, -3, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.35,
                    }}
                    className="text-2xl sm:text-3xl"
                  >
                    {step.icon}
                  </motion.div>
                </div>

                {/* =================================================
                    TITLE
                ================================================== */}

                <motion.h3
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.35 + index * 0.1,
                  }}
                  className="relative mt-5 text-lg font-extrabold leading-snug text-white sm:mt-6 sm:text-xl"
                >
                  {step.title}
                </motion.h3>

                {/* =================================================
                    DESCRIPTION
                ================================================== */}

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.45 + index * 0.1,
                  }}
                  className="relative mt-2.5 text-sm leading-6 text-white/70 sm:mt-3 sm:text-base sm:leading-7"
                >
                  {step.description}
                </motion.p>

                {/* =================================================
                    BOTTOM LINE
                ================================================== */}

                <motion.div
                  initial={{
                    scaleX: 0,
                  }}
                  whileInView={{
                    scaleX: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.6 + index * 0.1,
                  }}
                  className="mt-5 h-1 origin-left rounded-full bg-[#f4d35e]/70 sm:mt-6"
                />
              </motion.div>
            </div>
          ))}
        </div>

        {/* =====================================================
            WHATSAPP MESSAGE
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.98,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.65,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="mx-auto mt-7 max-w-3xl sm:mt-9 md:mt-10"
        >
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-green-300/20 bg-green-500/10 px-4 py-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:py-5 sm:text-left">

            {/* WhatsApp Icon */}

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-500 text-xl sm:h-12 sm:w-12 sm:text-2xl"
            >
              📱
            </motion.div>

            {/* Message */}

            <div className="min-w-0">
              <p className="text-sm font-extrabold text-white sm:text-base">
                Easy WhatsApp Ordering
              </p>

              <p className="mt-1 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                No online payment is required. Your order details are sent
                directly to Morya on WhatsApp for confirmation.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}