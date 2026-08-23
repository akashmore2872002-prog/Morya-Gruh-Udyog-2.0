"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#24120f] text-white">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >

              {/* CIRCULAR LOGO */}
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#d4a017] bg-white shrink-0">
                <Image
                  src="/logo.png"
                  alt="मोरया गृहउद्योग Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <div>
                <p className="text-xl font-extrabold">
                  मोरया
                </p>

                <p className="text-sm text-white/60">
                  गृहउद्योग
                </p>
              </div>

            </Link>

            <p className="mt-5 text-white/65 leading-relaxed">
              Authentic homemade Maharashtrian snacks and sweets,
              prepared with traditional recipes, quality ingredients
              and lots of care.
            </p>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/morya_0701/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Morya Gruh Udyog Instagram"
              className="inline-flex mt-6 w-10 h-10 rounded-full bg-white/10 items-center justify-center hover:bg-[#d4a017] hover:text-[#7b1e1e] transition"
            >
              ◎
            </a>

          </div>


          {/* QUICK LINKS */}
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


          {/* CUSTOMER SUPPORT */}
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
                  Payment on Delivery
                </p>
              </div>

              <div>
                <p className="text-sm text-white/40">
                  Ordering
                </p>

                <p className="mt-1 text-white/75">
                  WhatsApp Ordering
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


          {/* CONTACT */}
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
                  WhatsApp us for orders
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


      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5">

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/45">

            <p>
              © {new Date().getFullYear()} मोरया गृहउद्योग. All rights reserved.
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