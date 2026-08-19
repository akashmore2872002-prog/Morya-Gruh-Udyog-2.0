"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const savedCart = localStorage.getItem("cart");

        if (!savedCart) {
          setCartCount(0);
          return;
        }

        const cart = JSON.parse(savedCart);

        const count = cart.reduce(
          (total: number, item: { quantity?: number }) =>
            total + (item.quantity || 0),
          0
        );

        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      window.location.href = "/#products";
      return;
    }

    window.location.href = `/?search=${encodeURIComponent(
      query
    )}#products`;
  };

  return (
    <>
      {/* Top Announcement Bar */}

      <div className="bg-[#7b1e1e] text-white text-center text-sm py-2 px-4">
        <p>
          Homemade Maharashtrian Taste ❤️ &nbsp; | &nbsp; Freshly Prepared
        </p>
      </div>


      {/* Main Navbar */}

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="min-h-20 flex items-center justify-between gap-4">

            {/* Logo */}

            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center gap-3 shrink-0"
            >

              <div className="w-11 h-11 rounded-full bg-[#7b1e1e] flex items-center justify-center text-white font-bold text-lg">
                M
              </div>

              <div className="leading-tight">

                <p className="text-lg sm:text-xl font-extrabold text-[#7b1e1e]">
                  Morya
                </p>

                <p className="text-xs sm:text-sm font-semibold text-gray-600">
                  Gruh Udyog
                </p>

              </div>

            </Link>


            {/* Desktop Navigation */}

            <div className="hidden lg:flex items-center gap-8">

              <Link
                href="/"
                className="text-gray-700 font-medium hover:text-[#7b1e1e] transition"
              >
                Home
              </Link>

              <Link
                href="/#products"
                className="text-gray-700 font-medium hover:text-[#7b1e1e] transition"
              >
                Shop
              </Link>

              <Link
                href="/#categories"
                className="text-gray-700 font-medium hover:text-[#7b1e1e] transition"
              >
                Categories
              </Link>

              <Link
                href="/#about"
                className="text-gray-700 font-medium hover:text-[#7b1e1e] transition"
              >
                About
              </Link>

              <Link
                href="/#contact"
                className="text-gray-700 font-medium hover:text-[#7b1e1e] transition"
              >
                Contact
              </Link>

            </div>


            {/* Desktop Right Actions */}

            <div className="hidden md:flex items-center gap-3">

              {/* Search */}

              {searchOpen ? (

                <form
                  onSubmit={handleSearch}
                  className="flex items-center"
                >

                  <div className="relative">

                    <input
                      autoFocus
                      type="search"
                      value={searchQuery}
                      onChange={(event) =>
                        setSearchQuery(event.target.value)
                      }
                      placeholder="Search products..."
                      className="w-52 h-10 rounded-full border border-[#eadfd5] bg-[#fffdf8] pl-10 pr-10 outline-none text-sm focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                    />

                    <span className="absolute left-3 top-1/2 -translate-y-1/2">
                      🔍
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#7b1e1e]"
                      aria-label="Close search"
                    >
                      ×
                    </button>

                  </div>

                </form>

              ) : (

                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search products"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fff8e8] transition text-xl"
                >
                  🔍
                </button>

              )}


              {/* Wishlist */}

              <button
                type="button"
                aria-label="Wishlist"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fff8e8] transition text-xl"
              >
                ♡
              </button>


              {/* Cart */}

              <Link
                href="/cart"
                aria-label="Shopping Cart"
                className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fff8e8] transition text-xl"
              >
                🛒

                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-[#d4a017] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}

              </Link>


              {/* Shop Now */}

              <Link
                href="/#products"
                className="ml-2 bg-[#7b1e1e] text-white px-5 py-2.5 rounded-full font-semibold hover:bg-[#5e1515] transition"
              >
                Shop Now
              </Link>

            </div>


            {/* Mobile Actions */}

            <div className="flex md:hidden items-center gap-2">

              {/* Mobile Search */}

              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search products"
                className="w-10 h-10 flex items-center justify-center text-xl"
              >
                🔍
              </button>


              {/* Mobile Cart */}

              <Link
                href="/cart"
                aria-label="Shopping Cart"
                className="relative w-10 h-10 flex items-center justify-center text-xl"
              >
                🛒

                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 min-w-5 h-5 px-1 bg-[#d4a017] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}

              </Link>


              {/* Menu */}

              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 flex items-center justify-center text-2xl text-[#7b1e1e]"
              >
                {menuOpen ? "✕" : "☰"}
              </button>

            </div>

          </div>


          {/* Mobile Search Bar */}

          {searchOpen && (
            <div className="md:hidden pb-4">

              <form onSubmit={handleSearch}>

                <div className="relative">

                  <input
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search products..."
                    className="w-full h-12 rounded-full border border-[#eadfd5] bg-[#fffdf8] pl-12 pr-5 outline-none text-sm focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                  />

                  <span className="absolute left-4 top-1/2 -translate-y-1/2">
                    🔍
                  </span>

                </div>

              </form>

            </div>
          )}


          {/* Mobile Menu */}

          {menuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-5">

              <div className="flex flex-col gap-1">

                <Link
                  href="/"
                  onClick={closeMenu}
                  className="px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                >
                  Home
                </Link>

                <Link
                  href="/#products"
                  onClick={closeMenu}
                  className="px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                >
                  Shop
                </Link>

                <Link
                  href="/#categories"
                  onClick={closeMenu}
                  className="px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                >
                  Categories
                </Link>

                <Link
                  href="/#about"
                  onClick={closeMenu}
                  className="px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                >
                  About
                </Link>

                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                >
                  Contact
                </Link>

                <Link
                  href="/#products"
                  onClick={closeMenu}
                  className="mt-3 text-center bg-[#7b1e1e] text-white py-3 rounded-full font-semibold"
                >
                  Shop Now
                </Link>

              </div>

            </div>
          )}

        </div>

      </nav>
    </>
  );
}