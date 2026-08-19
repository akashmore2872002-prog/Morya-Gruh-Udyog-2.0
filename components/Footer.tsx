"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#24120f] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <Link href="/" className="inline-flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-[#d4a017] flex items-center justify-center text-[#7b1e1e] font-extrabold text-xl">
                M
              </div>

              <div>
                <p className="text-xl font-extrabold">
                  Morya
                </p>

                <p className="text-sm text-white/60">
                  Gruh Udyog
                </p>
              </div>

            </Link>

            <p className="mt-5 text-white/65 leading-relaxed">
              Authentic homemade Maharashtrian snacks and sweets,
              prepared with traditional recipes, quality ingredients
              and lots of care.
            </p>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/morya_0701/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-6 w-10 h-10 rounded-full bg-white/10 items-center justify-center hover:bg-[#d4a017] hover:text-[#7b1e1e] transition"
            >
              ◎
            </a>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-bold">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link
                href="/"
                className="text-white/65 hover:text-[#f4d477] transition"
              >
                Home
              </Link>

              <Link
                href="/#products"
                className="text-white/65 hover:text-[#f4d477] transition"
              >
                Shop
              </Link>

              <Link
                href="/#categories"
                className="text-white/65 hover:text-[#f4d477] transition"
              >
                Categories
              </Link>

              <Link
                href="/#reviews"
                className="text-white/65 hover:text-[#f4d477] transition"
              >
                Reviews
              </Link>

              <Link
                href="/#how-to-order"
                className="text-white/65 hover:text-[#f4d477] transition"
              >
                How To Order
              </Link>

            </div>

          </div>


          {/* Customer Support */}
          <div>

            <h3 className="text-lg font-bold">
              Customer Support
            </h3>

            <div className="mt-5 space-y-4">

              <div>
                <p className="text-sm text-white/40">
                  Payment
                </p>

                <p className="mt-1 text-white/75">
                  UPI Payments Accepted
                </p>
              </div>

              <div>
                <p className="text-sm text-white/40">
                  Ordering
                </p>

                <p className="mt-1 text-white/75">
                  Easy Online Ordering
                </p>
              </div>

              <div>
                <p className="text-sm text-white/40">
                  Delivery
                </p>

                <p className="mt-1 text-white/75">
                  Safe & Careful Delivery
                </p>
              </div>

            </div>

          </div>


          {/* Contact */}
          <div>

            <h3 className="text-lg font-bold">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-4">

              <div className="flex gap-3">
                <span className="text-[#f4d477]">
                  📍
                </span>

                <p className="text-white/65">
                  Maharashtra, India
                </p>
              </div>

              <div className="flex gap-3">
                <span className="text-[#f4d477]">
                  📱
                </span>

                <p className="text-white/65">
                  Contact us for orders
                </p>
              </div>

              <div className="flex gap-3">
                <span className="text-[#f4d477]">
                  📸
                </span>

                <p className="text-white/65">
                  Follow us on Instagram
                </p>
              </div>

            </div>

            <Link
              href="/#products"
              className="inline-flex mt-6 bg-[#d4a017] text-[#7b1e1e] px-6 py-3 rounded-full font-bold hover:bg-[#f4d477] transition"
            >
              Start Shopping →
            </Link>

          </div>

        </div>

      </div>


      {/* Bottom Bar */}
      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5">

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/45">

            <p>
              © {new Date().getFullYear()} Morya Gruh Udyog. All rights reserved.
            </p>

            <p>
              Homemade With ❤️ • Maharashtra
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}