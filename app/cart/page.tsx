"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#fff8e8]">

        {/* Header */}
        <header className="bg-[#7b1e1e] text-white">
          <div className="max-w-7xl mx-auto px-5 py-5">

            <Link
              href="/"
              className="text-2xl font-extrabold"
            >
              Morya Gruh Udyog
            </Link>

          </div>
        </header>


        {/* Empty Cart */}
        <section className="min-h-[70vh] flex items-center justify-center px-5">

          <div className="text-center max-w-md">

            <div className="text-7xl">
              🛒
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Your Cart is Empty
            </h1>

            <p className="mt-4 text-gray-600">
              Looks like you haven't added anything to your cart yet.
              Explore our homemade snacks and sweets.
            </p>

            <Link
              href="/#products"
              className="inline-block mt-8 bg-[#7b1e1e] text-white px-8 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
            >
              Continue Shopping →
            </Link>

          </div>

        </section>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8e8]">

      {/* Header */}
      <header className="bg-[#7b1e1e] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <Link
            href="/"
            className="text-xl sm:text-2xl font-extrabold"
          >
            Morya Gruh Udyog
          </Link>

          <Link
            href="/#products"
            className="text-sm sm:text-base text-white/80 hover:text-white"
          >
            ← Continue Shopping
          </Link>

        </div>

      </header>


      {/* Cart */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>

            <p className="text-[#d4a017] font-semibold uppercase tracking-wider text-sm">
              Your Selection
            </p>

            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Shopping Cart
            </h1>

          </div>

          <button
            type="button"
            onClick={clearCart}
            className="text-sm text-red-600 hover:text-red-800 font-semibold"
          >
            Clear Cart
          </button>

        </div>


        <div className="grid lg:grid-cols-3 gap-8">

          {/* Products */}
          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => (

              <div
                key={item.id ?? item.name}
                className="bg-white rounded-2xl shadow-sm p-4 sm:p-5"
              >

                <div className="flex gap-4">

                  {/* Image */}
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl overflow-hidden">

                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />

                  </div>


                  {/* Details */}
                  <div className="flex-1 min-w-0">

                    <div className="flex justify-between gap-3">

                      <div>

                        <h2 className="text-lg sm:text-xl font-bold text-[#7b1e1e]">
                          {item.name}
                        </h2>

                        <p className="mt-1 text-[#d4a017] font-bold">
                          ₹{item.price}
                        </p>

                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id ?? item.name)}
                        className="text-red-500 hover:text-red-700 text-sm font-semibold"
                      >
                        Remove
                      </button>

                    </div>


                    {/* Quantity */}
                    <div className="mt-5 flex items-center justify-between">

                      <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id ?? item.name,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          className="w-9 h-9 flex items-center justify-center font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
                        >
                          −
                        </button>

                        <span className="w-10 text-center font-bold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id ?? item.name,
                              item.quantity + 1
                            )
                          }
                          className="w-9 h-9 flex items-center justify-center font-bold text-[#7b1e1e] hover:bg-[#fff8e8]"
                        >
                          +
                        </button>

                      </div>


                      <p className="font-bold text-[#7b1e1e]">
                        ₹{item.price * item.quantity}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* Summary */}
          <aside className="bg-white rounded-2xl shadow-lg p-6 h-fit">

            <h2 className="text-2xl font-extrabold text-[#7b1e1e]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-gray-600">
                <span>Items</span>
                <span>
                  {cart.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>

              <div className="border-t pt-4 flex justify-between text-xl font-extrabold text-[#7b1e1e]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

            </div>


            {/* Checkout */}
            <Link
              href="/checkout"
              className="block mt-7 w-full text-center bg-[#7b1e1e] text-white py-3.5 rounded-full font-bold hover:bg-[#5e1515] transition"
            >
              Proceed to Checkout →
            </Link>


            <div className="mt-4 text-center">

              <p className="text-xs text-gray-500">
                Secure UPI payment available at checkout
              </p>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}