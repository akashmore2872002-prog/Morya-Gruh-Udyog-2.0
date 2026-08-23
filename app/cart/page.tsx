"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (sum, item) =>
      sum + item.quantity,
    0
  );

  /* =========================
     EMPTY CART
  ========================= */

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffdf8]">

        {/* HEADER */}

        <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >

              <span className="text-xl sm:text-2xl font-extrabold">
                Morya Gruh Udyog
              </span>

            </Link>

          </div>

        </header>


        {/* DECORATIVE BACKGROUND */}

        <div className="relative min-h-[calc(100vh-76px)] flex items-center justify-center px-5 overflow-hidden">

          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#d4a017]/10 blur-3xl" />

          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7b1e1e]/10 blur-3xl" />


          {/* EMPTY CART */}

          <div className="relative text-center max-w-md">

            <div className="mx-auto w-24 h-24 rounded-full bg-[#fff8e8] flex items-center justify-center text-5xl shadow-sm">
              🛒
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#d4a017]">
              Your Selection
            </p>

            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Your Cart is Empty
            </h1>

            <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
              Looks like you haven't added anything
              to your cart yet. Discover our
              homemade Maharashtrian snacks and
              sweets.
            </p>

            <Link
              href="/#products"
              className="inline-flex items-center justify-center mt-8 min-h-[48px] px-8 bg-[#7b1e1e] text-white rounded-full font-bold hover:bg-[#5e1515] transition active:scale-95 shadow-lg"
            >
              Continue Shopping
              <span className="ml-2">
                →
              </span>
            </Link>

          </div>

        </div>

      </main>
    );
  }


  /* =========================
     CART PAGE
  ========================= */

  return (
    <main className="min-h-screen bg-[#fffdf8]">

      {/* =========================
          HEADER
      ========================= */}

      <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

          <div className="flex items-center justify-between gap-4">

            <Link
              href="/"
              className="text-lg sm:text-2xl font-extrabold whitespace-nowrap"
            >
              Morya Gruh Udyog
            </Link>

            <Link
              href="/#products"
              className="text-xs sm:text-sm font-semibold text-white/80 hover:text-white transition whitespace-nowrap"
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>

      </header>


      {/* =========================
          MAIN
      ========================= */}

      <section className="relative overflow-hidden">

        {/* BACKGROUND DECORATION */}

        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#d4a017]/10 blur-3xl pointer-events-none" />

        <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-[#7b1e1e]/10 blur-3xl pointer-events-none" />


        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">


          {/* =========================
              PAGE HEADING
          ========================= */}

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-7 sm:mb-9">

            <div>

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#d4a017]">
                Your Selection
              </p>

              <h1 className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#7b1e1e]">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm sm:text-base text-gray-500">
                {itemCount}{" "}
                {itemCount === 1
                  ? "item"
                  : "items"}{" "}
                selected
              </p>

            </div>


            {/* CLEAR CART */}

            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto min-h-[44px] px-4 rounded-full border border-red-200 text-sm text-red-600 hover:bg-red-50 font-semibold transition active:scale-95"
            >
              Clear Cart
            </button>

          </div>


          {/* =========================
              CART CONTENT
          ========================= */}

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">


            {/* =========================
                PRODUCTS
            ========================= */}

            <div className="lg:col-span-2 space-y-4">

              {cart.map((item) => (

                <div
                  key={
                    item.id ??
                    item.name
                  }
                  className="bg-white rounded-2xl sm:rounded-3xl border border-[#eadfd5] shadow-sm hover:shadow-md transition-shadow p-4 sm:p-5"
                >

                  <div className="flex gap-3 sm:gap-5">


                    {/* PRODUCT IMAGE */}

                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#f7f5f1]">

                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />

                    </div>


                    {/* PRODUCT DETAILS */}

                    <div className="flex-1 min-w-0">

                      <div className="flex justify-between gap-3">

                        <div className="min-w-0">

                          <h2 className="text-base sm:text-xl font-extrabold text-[#7b1e1e] leading-tight">
                            {item.name}
                          </h2>

                          <p className="mt-1 text-sm sm:text-base font-bold text-[#d4a017]">
                            ₹{item.price}
                          </p>

                        </div>


                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.id ??
                                item.name
                            )
                          }
                          className="shrink-0 text-xs sm:text-sm text-red-500 hover:text-red-700 font-semibold min-h-[36px]"
                        >
                          Remove
                        </button>

                      </div>


                      {/* QUANTITY + ITEM TOTAL */}

                      <div className="mt-4 sm:mt-6 flex items-center justify-between gap-3">


                        {/* QUANTITY */}

                        <div className="flex items-center border border-[#eadfd5] rounded-full overflow-hidden bg-[#fffdf8]">

                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() =>
                              updateQuantity(
                                item.id ??
                                  item.name,
                                Math.max(
                                  1,
                                  item.quantity -
                                    1
                                )
                              )
                            }
                            className="w-10 h-10 flex items-center justify-center font-bold text-lg text-[#7b1e1e] hover:bg-[#fff8e8] active:bg-[#f5e7c7] transition"
                          >
                            −
                          </button>

                          <span className="w-10 text-center font-bold text-sm sm:text-base">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() =>
                              updateQuantity(
                                item.id ??
                                  item.name,
                                item.quantity +
                                  1
                              )
                            }
                            className="w-10 h-10 flex items-center justify-center font-bold text-lg text-[#7b1e1e] hover:bg-[#fff8e8] active:bg-[#f5e7c7] transition"
                          >
                            +
                          </button>

                        </div>


                        {/* ITEM TOTAL */}

                        <p className="text-sm sm:text-lg font-extrabold text-[#7b1e1e] whitespace-nowrap">
                          ₹
                          {item.price *
                            item.quantity}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>


            {/* =========================
                ORDER SUMMARY
            ========================= */}

            <aside className="lg:sticky lg:top-24 h-fit">

              <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#eadfd5] shadow-lg p-5 sm:p-6">


                <h2 className="text-xl sm:text-2xl font-extrabold text-[#7b1e1e]">
                  Order Summary
                </h2>


                {/* SUMMARY */}

                <div className="mt-6 space-y-4">

                  <div className="flex justify-between text-sm sm:text-base text-gray-600">
                    <span>
                      Items
                    </span>

                    <span className="font-semibold">
                      {itemCount}
                    </span>
                  </div>


                  <div className="flex justify-between text-sm sm:text-base text-gray-600">
                    <span>
                      Subtotal
                    </span>

                    <span className="font-semibold">
                      ₹{total}
                    </span>
                  </div>


                  <div className="border-t border-[#eadfd5] pt-4 flex justify-between text-lg sm:text-xl font-extrabold text-[#7b1e1e]">

                    <span>
                      Total
                    </span>

                    <span>
                      ₹{total}
                    </span>

                  </div>

                </div>


                {/* CHECKOUT */}

                <Link
                  href="/checkout"
                  className="flex items-center justify-center mt-7 w-full min-h-[50px] bg-[#7b1e1e] text-white rounded-full font-bold hover:bg-[#5e1515] transition active:scale-[0.98] shadow-md"
                >
                  Proceed to Checkout
                  <span className="ml-2">
                    →
                  </span>
                </Link>


                {/* SECURITY NOTE */}

                <div className="mt-4 rounded-xl bg-[#fff8e8] p-3.5 text-center">

                  <p className="text-xs text-gray-500 leading-relaxed">
                    🔒 Secure UPI payment available
                    at checkout
                  </p>

                </div>

              </div>

            </aside>

          </div>

        </div>

      </section>

    </main>
  );
}