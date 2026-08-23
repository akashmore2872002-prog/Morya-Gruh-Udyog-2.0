"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { cart } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /*
   * Total quantity of products in cart
   *
   * Example:
   * Chakli × 2
   * Ladoo × 1
   *
   * Cart count = 3
   */

  const cartCount = cart.reduce(
    (total, item) =>
      total + Number(item.quantity),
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
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* =========================
            MAIN NAVBAR
        ========================= */}

        <div className="min-h-20 flex items-center justify-between">

          {/* =========================
              BRAND
          ========================= */}

          <Link
            href="/"
            className="group"
            onClick={closeMobileMenu}
          >

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.2,
              }}
              className="flex items-center gap-2.5 sm:gap-3"
            >

              {/* LOGO */}

              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0">

                <Image
                  src="/logo.png"
                  alt="मोरया गृहउद्योग"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />

              </div>


              {/* BRAND NAME */}

              <div className="leading-tight">

                <div className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#7b1e1e] group-hover:text-[#5e1515] transition">

                  मोरया गृहउद्योग

                </div>

                <div className="text-[9px] sm:text-[10px] lg:text-xs tracking-[0.15em] sm:tracking-[0.18em] text-gray-500 uppercase mt-1">

                  Homemade With Love

                </div>

              </div>

            </motion.div>

          </Link>


          {/* =========================
              DESKTOP MENU
          ========================= */}

          <div className="hidden md:flex items-center gap-7">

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


            {/* =========================
                CART BUTTON
            ========================= */}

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
                className="relative bg-[#7b1e1e] text-white px-5 py-2.5 rounded-full font-bold hover:bg-[#5e1515] transition shadow-sm inline-flex items-center gap-2"
              >

                🛒

                <span>
                  Cart
                </span>


                {/* CART COUNT */}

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
                    className="min-w-[22px] h-[22px] px-1 rounded-full bg-[#d4a017] text-[#7b1e1e] text-xs font-extrabold flex items-center justify-center"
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

          <div className="md:hidden flex items-center gap-2">

            {/* MOBILE CART */}

            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative w-11 h-11 rounded-full bg-[#fff8e8] text-[#7b1e1e] flex items-center justify-center text-xl"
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
                  className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-[#d4a017] text-[#7b1e1e] text-[10px] font-extrabold flex items-center justify-center border-2 border-white"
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
              className="w-11 h-11 rounded-full bg-[#7b1e1e] text-white flex items-center justify-center"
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
              className="md:hidden overflow-hidden"
            >

              <div className="pb-5 pt-2">

                <div className="bg-[#fffaf0] rounded-2xl border border-[#ead9ad] p-3 shadow-sm">

                  {/* HOME */}

                  <MobileNavLink
                    href="/"
                    onClick={closeMobileMenu}
                  >
                    🏠
                    <span>
                      Home
                    </span>
                  </MobileNavLink>


                  {/* PRODUCTS */}

                  <MobileNavLink
                    href="/#products"
                    onClick={closeMobileMenu}
                  >
                    🛍️
                    <span>
                      Products
                    </span>
                  </MobileNavLink>


                  {/* ABOUT */}

                  <MobileNavLink
                    href="/#about"
                    onClick={closeMobileMenu}
                  >
                    ❤️
                    <span>
                      About
                    </span>
                  </MobileNavLink>


                  {/* CONTACT */}

                  <MobileNavLink
                    href="/#contact"
                    onClick={closeMobileMenu}
                  >
                    📞
                    <span>
                      Contact
                    </span>
                  </MobileNavLink>


                  {/* CART */}

                  <Link
                    href="/cart"
                    onClick={closeMobileMenu}
                    className="mt-2 flex items-center justify-between bg-[#7b1e1e] text-white px-5 py-3.5 rounded-xl font-bold"
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-xl">
                        🛒
                      </span>

                      <span>
                        Shopping Cart
                      </span>

                    </div>


                    {cartCount > 0 && (

                      <span className="min-w-[26px] h-[26px] px-1 rounded-full bg-[#d4a017] text-[#7b1e1e] text-xs font-extrabold flex items-center justify-center">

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
        className="font-semibold text-gray-700 hover:text-[#7b1e1e] transition"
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
      className="flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-gray-700 hover:bg-white hover:text-[#7b1e1e] transition"
    >

      {children}

    </Link>
  );
}