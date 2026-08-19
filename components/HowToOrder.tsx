"use client";

import Link from "next/link";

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
    icon: "💳",
    title: "Pay By UPI",
    description:
      "Complete your payment using your preferred UPI app and place your order.",
  },
];

export default function HowToOrder() {
  return (
    <section
      id="how-to-order"
      className="bg-[#7b1e1e] text-white py-16 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-[#f4d477] font-semibold uppercase tracking-[0.2em] text-sm">
            Simple & Convenient
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-extrabold">
            How To Order
          </h2>

          <p className="mt-4 text-white/75 text-base sm:text-lg">
            Enjoy your favourite Morya products in just a few simple steps.
          </p>

        </div>


        {/* Steps */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {steps.map((step, index) => (

            <div
              key={step.number}
              className="relative group"
            >

              {/* Card */}
              <div className="h-full rounded-2xl border border-white/10 bg-white/10 backdrop-blur-sm p-6 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">

                {/* Number */}
                <div className="flex items-center justify-between">

                  <span className="text-[#f4d477] text-sm font-extrabold tracking-wider">
                    {step.number}
                  </span>

                  <span className="text-3xl">
                    {step.icon}
                  </span>

                </div>


                {/* Title */}
                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>


                {/* Description */}
                <p className="mt-3 text-white/70 leading-relaxed">
                  {step.description}
                </p>

              </div>


              {/* Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-5 -translate-y-1/2 text-[#f4d477] text-2xl z-10">
                  →
                </div>
              )}

            </div>

          ))}

        </div>


        {/* CTA */}
        <div className="mt-12 text-center">

          <Link
            href="/#products"
            className="inline-flex items-center justify-center bg-white text-[#7b1e1e] px-8 py-3.5 rounded-full font-bold hover:bg-[#f4d477] transition"
          >
            Start Shopping
            <span className="ml-2">→</span>
          </Link>

        </div>

      </div>
    </section>
  );
}