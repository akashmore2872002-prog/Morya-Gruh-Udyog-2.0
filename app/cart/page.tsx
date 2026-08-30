"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  /*
   * LOAD CART
   */

  const loadCart = () => {
    try {
      const storedCart =
        localStorage.getItem("morya-cart");

      if (!storedCart) {
        setCart([]);
        setLoaded(true);
        return;
      }

      const parsedCart =
        JSON.parse(storedCart);

      if (Array.isArray(parsedCart)) {
        setCart(parsedCart);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error(
        "Unable to load cart:",
        error
      );

      setCart([]);
    }

    setLoaded(true);
  };

  /*
   * LOAD WHEN PAGE OPENS
   */

  useEffect(() => {
    loadCart();

    const handleCartUpdated = () => {
      loadCart();
    };

    window.addEventListener(
      "cartUpdated",
      handleCartUpdated
    );

    window.addEventListener(
      "storage",
      handleCartUpdated
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdated
      );

      window.removeEventListener(
        "storage",
        handleCartUpdated
      );
    };
  }, []);

  /*
   * SAVE CART
   */

  const saveCart = (
    updatedCart: CartItem[]
  ) => {
    setCart(updatedCart);

    localStorage.setItem(
      "morya-cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  /*
   * UPDATE QUANTITY
   */

  const updateQuantity = (
    id: string,
    quantity: number
  ) => {
    if (quantity < 1) {
      return;
    }

    const updatedCart = cart.map(
      (item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
    );

    saveCart(updatedCart);
  };

  /*
   * REMOVE ITEM
   */

  const removeFromCart = (
    id: string
  ) => {
    const updatedCart =
      cart.filter(
        (item) => item.id !== id
      );

    saveCart(updatedCart);
  };

  /*
   * CLEAR CART
   */

  const clearCart = () => {
    localStorage.removeItem(
      "morya-cart"
    );

    setCart([]);

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  /*
   * TOTAL
   */

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price || 0) *
        Number(item.quantity || 0),
    0
  );

  /*
   * ITEM COUNT
   */

  const itemCount = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.quantity || 0),
    0
  );

  /*
   * LOADING
   */

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#fffdf8] flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl">
            🛒
          </div>

          <p className="mt-4 text-gray-500">
            Loading your cart...
          </p>
        </div>
      </main>
    );
  }

  /*
   * EMPTY CART
   */

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffdf8]">

        <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

            <Link
              href="/"
              className="text-xl sm:text-2xl font-extrabold"
            >
              Morya Gruh Udyog
            </Link>

          </div>

        </header>

        <div className="min-h-[calc(100vh-76px)] flex items-center justify-center px-5">

          <div className="text-center max-w-md">

            <div className="mx-auto w-24 h-24 rounded-full bg-[#fff8e8] flex items-center justify-center text-5xl">
              🛒
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#d4a017]">
              Your Selection
            </p>

            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Your Cart is Empty
            </h1>

            <p className="mt-4 text-gray-600">
              Looks like you haven't added
              anything to your cart yet.
            </p>

            <Link
              href="/#products"
              className="inline-flex items-center justify-center mt-8 min-h-[48px] px-8 bg-[#7b1e1e] text-white rounded-full font-bold hover:bg-[#5e1515] transition"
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

  /*
   * CART PAGE
   */

  return (
    <main className="min-h-screen bg-[#fffdf8]">

      {/* HEADER */}

      <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

          <div className="flex items-center justify-between gap-4">

            <Link
              href="/"
              className="text-lg sm:text-2xl font-extrabold"
            >
              Morya Gruh Udyog
            </Link>

            <Link
              href="/#products"
              className="text-sm font-semibold text-white/80 hover:text-white"
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>

      </header>

      {/* MAIN */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* TITLE */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d4a017]">
              Your Selection
            </p>

            <h1 className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#7b1e1e]">
              Shopping Cart
            </h1>

            <p className="mt-2 text-gray-500">
              {itemCount}{" "}
              {itemCount === 1
                ? "item"
                : "items"}{" "}
              selected
            </p>

          </div>

          <button
            type="button"
            onClick={clearCart}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full border border-red-200 text-sm text-red-600 hover:bg-red-50 font-semibold transition"
          >
            Clear Cart
          </button>

        </div>

        {/* CONTENT */}

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">

          {/* PRODUCTS */}

          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => {

              const safeImage =
                item.image &&
                item.image.trim() !== ""
                  ? item.image
                  : "/products/chakli.jpg";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-[#eadfd5] shadow-sm p-4 sm:p-5"
                >

                  <div className="flex gap-4">

                    {/* IMAGE */}

                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#f7f5f1]">

                      <Image
                        src={safeImage}
                        alt={item.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />

                    </div>

                    {/* DETAILS */}

                    <div className="flex-1 min-w-0">

                      <div className="flex justify-between gap-3">

                        <div>

                          <h2 className="text-base sm:text-xl font-extrabold text-[#7b1e1e]">
                            {item.name}
                          </h2>

                          <p className="mt-1 text-sm font-bold text-[#d4a017]">
                            ₹
                            {Number(
                              item.price
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {item.weight}
                          </p>

                        </div>

                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.id
                            )
                          }
                          className="text-xs sm:text-sm text-red-500 hover:text-red-700 font-semibold"
                        >
                          Remove
                        </button>

                      </div>

                      {/* QUANTITY */}

                      <div className="mt-4 flex items-center justify-between gap-3">

                        <div className="flex items-center border border-[#eadfd5] rounded-full overflow-hidden">

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                Math.max(
                                  1,
                                  item.quantity -
                                    1
                                )
                              )
                            }
                            className="w-10 h-10 flex items-center justify-center font-bold text-lg text-[#7b1e1e] hover:bg-[#fff8e8]"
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
                                item.id,
                                item.quantity +
                                  1
                              )
                            }
                            className="w-10 h-10 flex items-center justify-center font-bold text-lg text-[#7b1e1e] hover:bg-[#fff8e8]"
                          >
                            +
                          </button>

                        </div>

                        {/* ITEM TOTAL */}

                        <p className="text-base sm:text-lg font-extrabold text-[#7b1e1e]">
                          ₹
                          {(
                            Number(
                              item.price
                            ) *
                            Number(
                              item.quantity
                            )
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* ORDER SUMMARY */}

          <aside className="lg:sticky lg:top-24 h-fit">

            <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#eadfd5] shadow-lg p-5 sm:p-6">

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#7b1e1e]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>
                    Items
                  </span>

                  <span className="font-semibold">
                    {itemCount}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>
                    Subtotal
                  </span>

                  <span className="font-semibold">
                    ₹
                    {total.toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>

                <div className="border-t border-[#eadfd5] pt-4 flex justify-between text-xl font-extrabold text-[#7b1e1e]">

                  <span>
                    Total
                  </span>

                  <span>
                    ₹
                    {total.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                </div>

              </div>

              {/* CHECKOUT */}

              <Link
                href="/checkout"
                className="flex items-center justify-center mt-7 w-full min-h-[50px] bg-[#7b1e1e] text-white rounded-full font-bold hover:bg-[#5e1515] transition"
              >
                Proceed to Checkout
                <span className="ml-2">
                  →
                </span>
              </Link>

              <div className="mt-4 rounded-xl bg-[#fff8e8] p-3.5 text-center">

                <p className="text-xs text-gray-500">
                  🔒 Secure UPI payment available
                  at checkout
                </p>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}