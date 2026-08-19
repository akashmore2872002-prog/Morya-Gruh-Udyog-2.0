"use client";

const benefits = [
  {
    icon: "🏠",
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
      "Authentic flavours inspired by Maharashtrian food traditions.",
  },
  {
    icon: "📦",
    title: "Careful Packaging",
    description:
      "Products are packed carefully so they reach your home in great condition.",
  },
  {
    icon: "🚚",
    title: "Easy Ordering",
    description:
      "Simple online ordering with convenient delivery and UPI payment.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-morya"
      className="bg-white py-16 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-[#d4a017] font-semibold uppercase tracking-[0.2em] text-sm">
            The Morya Difference
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e]">
            Why Choose Morya?
          </h2>

          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            From traditional recipes to careful packaging, every part
            of the Morya experience is made with care.
          </p>

        </div>


        {/* Benefits */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

          {benefits.map((benefit) => (

            <div
              key={benefit.title}
              className="group rounded-2xl border border-gray-100 bg-[#fffdf8] p-6 sm:p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#fff8e8] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              {/* Title */}
              <h3 className="mt-5 text-xl font-bold text-[#7b1e1e]">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-600 leading-relaxed">
                {benefit.description}
              </p>

            </div>

          ))}

        </div>


        {/* Bottom Trust Strip */}
        <div className="mt-12 rounded-2xl bg-[#7b1e1e] text-white p-6 sm:p-8">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

            <div>
              <p className="text-2xl sm:text-3xl font-extrabold">
                100%
              </p>
              <p className="mt-1 text-sm text-white/80">
                Homemade Feel
              </p>
            </div>

            <div>
              <p className="text-2xl sm:text-3xl font-extrabold">
                Fresh
              </p>
              <p className="mt-1 text-sm text-white/80">
                Prepared With Care
              </p>
            </div>

            <div>
              <p className="text-2xl sm:text-3xl font-extrabold">
                UPI
              </p>
              <p className="mt-1 text-sm text-white/80">
                Easy Payment
              </p>
            </div>

            <div>
              <p className="text-2xl sm:text-3xl font-extrabold">
                ❤️
              </p>
              <p className="mt-1 text-sm text-white/80">
                Made With Love
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}