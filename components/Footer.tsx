"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full overflow-hidden bg-[#24120f] text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">

        {/* =========================================
            FOOTER CONTENT
        ========================================= */}

        <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-10">

          {/* =========================================
              BRAND
          ========================================= */}

          <div className="col-span-2 min-w-0 lg:col-span-1">

            <Link
              href="/"
              className="inline-flex max-w-full items-center gap-3"
            >

              {/* LOGO */}

              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#d4a017] bg-white sm:h-14 sm:w-14">

                <Image
                  src="/logo.png"
                  alt="मोरया गृहउद्योग Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />

              </div>

              {/* NAME */}

              <div className="min-w-0">

                <p className="break-words text-lg font-extrabold sm:text-xl">
                  मोरया
                </p>

                <p className="text-xs text-white/60 sm:text-sm">
                  गृहउद्योग
                </p>

              </div>

            </Link>

            <p className="mt-4 max-w-md break-words text-sm leading-6 text-white/65 sm:mt-5 sm:text-base sm:leading-relaxed">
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
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-[#d4a017] hover:text-[#7b1e1e] sm:mt-6"
            >
              ◎
            </a>

          </div>


          {/* =========================================
              QUICK LINKS
          ========================================= */}

          <div className="min-w-0">

            <h3 className="text-base font-bold sm:text-lg">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3 sm:mt-5">

              <Link
                href="/"
                className="w-fit break-words text-sm text-white/65 transition hover:text-[#f4d477] sm:text-base"
              >
                Home
              </Link>

              <Link
                href="/#products"
                className="w-fit break-words text-sm text-white/65 transition hover:text-[#f4d477] sm:text-base"
              >
                Shop
              </Link>

              <Link
                href="/#categories"
                className="w-fit break-words text-sm text-white/65 transition hover:text-[#f4d477] sm:text-base"
              >
                Categories
              </Link>

              <Link
                href="/#reviews"
                className="w-fit break-words text-sm text-white/65 transition hover:text-[#f4d477] sm:text-base"
              >
                Reviews
              </Link>

              <Link
                href="/#how-to-order"
                className="w-fit break-words text-sm text-white/65 transition hover:text-[#f4d477] sm:text-base"
              >
                How To Order
              </Link>

            </div>

          </div>


          {/* =========================================
              CUSTOMER SUPPORT
          ========================================= */}

          <div className="min-w-0">

            <h3 className="text-base font-bold sm:text-lg">
              Customer Support
            </h3>

            <div className="mt-4 space-y-4 sm:mt-5">

              <div>

                <p className="text-xs text-white/40 sm:text-sm">
                  Payment
                </p>

                <p className="mt-1 break-words text-sm text-white/75 sm:text-base">
                  Payment on Delivery
                </p>

              </div>

              <div>

                <p className="text-xs text-white/40 sm:text-sm">
                  Ordering
                </p>

                <p className="mt-1 break-words text-sm text-white/75 sm:text-base">
                  WhatsApp Ordering
                </p>

              </div>

              <div>

                <p className="text-xs text-white/40 sm:text-sm">
                  Delivery
                </p>

                <p className="mt-1 break-words text-sm text-white/75 sm:text-base">
                  Safe & Careful Delivery
                </p>

              </div>

            </div>

          </div>


          {/* =========================================
              GET IN TOUCH
          ========================================= */}

          <div className="min-w-0">

            <h3 className="text-base font-bold sm:text-lg">
              Get In Touch
            </h3>

            <div className="mt-4 space-y-4 sm:mt-5">

              <div className="flex min-w-0 gap-3">

                <span className="shrink-0 text-[#f4d477]">
                  📍
                </span>

                <p className="break-words text-sm text-white/65 sm:text-base">
                  Maharashtra, India
                </p>

              </div>

              <div className="flex min-w-0 gap-3">

                <span className="shrink-0 text-[#f4d477]">
                  📱
                </span>

                <p className="break-words text-sm text-white/65 sm:text-base">
                  WhatsApp us for orders
                </p>

              </div>

              <div className="flex min-w-0 gap-3">

                <span className="shrink-0 text-[#f4d477]">
                  📸
                </span>

                <p className="break-words text-sm text-white/65 sm:text-base">
                  Follow us on Instagram
                </p>

              </div>

            </div>

            {/* SHOP BUTTON */}

            <Link
              href="/#products"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#d4a017] px-5 py-3 text-sm font-bold text-[#7b1e1e] transition hover:bg-[#f4d477] sm:mt-6 sm:w-auto sm:px-6 sm:text-base"
            >
              Start Shopping →
            </Link>

          </div>

        </div>


        {/* =========================================
            BOTTOM BAR
        ========================================= */}

        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-10">

          <div className="flex flex-col items-center justify-between gap-2 text-center text-[11px] text-white/45 sm:text-sm md:flex-row md:text-left">

            <p className="break-words">
              © {new Date().getFullYear()} मोरया गृहउद्योग. All rights reserved.
            </p>

            <p className="break-words">
              Homemade With ❤️ • Maharashtra
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}