"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { cart } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  /*
   * TOTAL CART QUANTITY
   */

  const cartCount = cart.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{
        opacity: 0,
        y: -25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="sticky top-0 z-50 w-full overflow-visible border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md"
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">

        {/* =========================
            MAIN NAVBAR
        ========================= */}

        <div className="flex min-h-16 items-center justify-between gap-2 sm:min-h-20">

          {/* =========================
              BRAND
          ========================= */}

          <Link
            href="/"
            className="group min-w-0"
            onClick={closeMobileMenu}
          >
            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.2,
              }}
              className="flex min-w-0 items-center gap-2 sm:gap-3"
            >

              {/* LOGO */}

              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full sm:h-12 sm:w-12">

                <Image
                  src="/logo.png"
                  alt="मोरया गृहउद्योग"
                  fill
                  sizes="48px"
                  className="object-cover"
                />

              </div>

              {/* BRAND NAME */}

              <div className="min-w-0 leading-tight">

                <div className="truncate text-sm font-extrabold text-[#7b1e1e] transition group-hover:text-[#5e1515] sm:text-xl lg:text-2xl">
                  मोरया गृहउद्योग
                </div>

                <div className="mt-0.5 truncate text-[7px] uppercase tracking-[0.12em] text-gray-500 sm:mt-1 sm:text-[10px] sm:tracking-[0.18em]">
                  Homemade With Love
                </div>

              </div>

            </motion.div>
          </Link>

          {/* =========================
              DESKTOP MENU
          ========================= */}

          <div className="hidden items-center gap-5 md:flex lg:gap-7">

            <NavLink href="/">
              Home
            </NavLink>

            <NavLink href="/#products">
              Products
            </NavLink>

            <NavLink href="/#about">
              About
            </NavLink>

            <NavLink href="/#contact">
              Contact
            </NavLink>

            {/* CART */}

            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <Link
                href="/cart"
                className="relative inline-flex items-center gap-2 rounded-full bg-[#7b1e1e] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#5e1515] lg:px-5"
              >
                <span>🛒</span>

                <span>
                  Cart
                </span>

                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{
                      scale: 0,
                      opacity: 0,
                    }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 20,
                    }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d4a017] px-1 text-[10px] font-extrabold text-[#7b1e1e] sm:h-[22px] sm:min-w-[22px] sm:text-xs"
                  >
                    {cartCount}
                  </motion.span>
                )}

              </Link>
            </motion.div>

          </div>

          {/* =========================
              MOBILE CONTROLS
          ========================= */}

          <div className="flex shrink-0 items-center gap-1.5 md:hidden">

            {/* MOBILE CART */}

            <Link
              href="/cart"
              aria-label={`Shopping Cart${
                cartCount > 0
                  ? `, ${cartCount} items`
                  : ""
              }`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#fff8e8] text-lg text-[#7b1e1e] sm:h-11 sm:w-11 sm:text-xl"
            >

              🛒

              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{
                    scale: 0,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 20,
                  }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#d4a017] px-1 text-[9px] font-extrabold text-[#7b1e1e] sm:h-5 sm:min-w-5 sm:text-[10px]"
                >
                  {cartCount}
                </motion.span>
              )}

            </Link>

            {/* MOBILE MENU BUTTON */}

            <motion.button
              type="button"
              whileTap={{
                scale: 0.9,
              }}
              onClick={() =>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              aria-label={
                mobileMenuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={
                mobileMenuOpen
              }
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7b1e1e] text-white sm:h-11 sm:w-11"
            >
              {mobileMenuOpen ? (
                <span className="text-2xl leading-none">
                  ×
                </span>
              ) : (
                <span className="text-xl leading-none">
                  ☰
                </span>
              )}
            </motion.button>

          </div>

        </div>

        {/* =========================
            MOBILE MENU
        ========================= */}

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="overflow-hidden md:hidden"
            >

              <div className="pb-4 pt-1">

                <div className="rounded-2xl border border-[#ead9ad] bg-[#fffaf0] p-2 shadow-sm">

                  {/* HOME */}

                  <MobileNavLink
                    href="/"
                    onClick={closeMobileMenu}
                  >
                    <span>🏠</span>
                    <span>Home</span>
                  </MobileNavLink>

                  {/* PRODUCTS */}

                  <MobileNavLink
                    href="/#products"
                    onClick={closeMobileMenu}
                  >
                    <span>🛍️</span>
                    <span>Products</span>
                  </MobileNavLink>

                  {/* ABOUT */}

                  <MobileNavLink
                    href="/#about"
                    onClick={closeMobileMenu}
                  >
                    <span>❤️</span>
                    <span>About</span>
                  </MobileNavLink>

                  {/* CONTACT */}

                  <MobileNavLink
                    href="/#contact"
                    onClick={closeMobileMenu}
                  >
                    <span>📞</span>
                    <span>Contact</span>
                  </MobileNavLink>

                  {/* CART */}

                  <Link
                    href="/cart"
                    onClick={closeMobileMenu}
                    className="mt-1 flex min-h-12 items-center justify-between rounded-xl bg-[#7b1e1e] px-4 py-3 text-sm font-bold text-white"
                  >

                    <div className="flex items-center gap-3">
                      <span className="text-lg">
                        🛒
                      </span>

                      <span>
                        Shopping Cart
                      </span>
                    </div>

                    {cartCount > 0 && (
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#d4a017] px-1 text-[10px] font-extrabold text-[#7b1e1e]">
                        {cartCount}
                      </span>
                    )}

                  </Link>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
}


/* =================================
   DESKTOP NAV LINK
================================= */

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{
        y: -2,
      }}
      transition={{
        duration: 0.2,
      }}
    >
      <Link
        href={href}
        className="whitespace-nowrap text-sm font-semibold text-gray-700 transition hover:text-[#7b1e1e] lg:text-base"
      >
        {children}
      </Link>
    </motion.div>
  );
}


/* =================================
   MOBILE NAV LINK
================================= */

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex min-h-12 items-center gap-4 rounded-xl px-4 py-3 text-sm font-bold text-gray-700 transition hover:bg-white hover:text-[#7b1e1e] active:bg-white sm:text-base"
    >
      {children}
    </Link>
  );
}