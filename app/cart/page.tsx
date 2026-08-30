"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  weight?: string;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  /* =========================
     LOAD CART
  ========================= */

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

  /* =========================
     LOAD WHEN PAGE OPENS
  ========================= */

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

  /* =========================
     SAVE CART
  ========================= */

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

  /* =========================
     UPDATE QUANTITY
  ========================= */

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

  /* =========================
     REMOVE
  ========================= */

  const removeFromCart = (
    id: string
  ) => {
    const updatedCart =
      cart.filter(
        (item) => item.id !== id
      );

    saveCart(updatedCart);
  };

  /* =========================
     CLEAR CART
  ========================= */

  const clearCart = () => {
    localStorage.removeItem(
      "morya-cart"
    );

    setCart([]);

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  /* =========================
     TOTAL
  ========================= */

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price || 0) *
        Number(item.quantity || 0),
    0
  );

  /* =========================
     ITEM COUNT
  ========================= */

  const itemCount = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.quantity || 0),
    0
  );

  /* =========================
     LOADING
  ========================= */

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffdf8] px-4">
        <div className="text-center">
          <div className="text-4xl">🛒</div>

          <p className="mt-4 text-sm text-gray-500 sm:text-base">
            Loading your cart...
          </p>
        </div>
      </main>
    );
  }

  /* =========================
     EMPTY CART
  ========================= */

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffdf8]">

        <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">
          <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6">

            <Link
              href="/"
              className="break-words text-lg font-extrabold sm:text-2xl"
            >
              Morya Gruh Udyog
            </Link>

          </div>
        </header>

        <div className="flex min-h-[calc(100vh-76px)] items-center justify-center px-4 py-8 sm:px-5">

          <div className="w-full max-w-md text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fff8e8] text-4xl sm:h-24 sm:w-24 sm:text-5xl">
              🛒
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#d4a017] sm:mt-7 sm:text-sm">
              Your Selection
            </p>

            <h1 className="mt-2 break-words text-2xl font-extrabold leading-tight text-[#7b1e1e] sm:text-3xl sm:text-4xl">
              Your Cart is Empty
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-600 sm:text-base">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link
              href="/#products"
              className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#7b1e1e] px-6 py-3 font-bold text-white transition hover:bg-[#5e1515] sm:mt-8 sm:w-auto sm:px-8"
            >
              Continue Shopping
              <span className="ml-2">→</span>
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
    <main className="min-h-screen overflow-x-hidden bg-[#fffdf8]">

      {/* HEADER */}

      <header className="sticky top-0 z-40 bg-[#24120f] text-white shadow-lg">

        <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6">

          <div className="flex min-w-0 items-center justify-between gap-3">

            <Link
              href="/"
              className="min-w-0 break-words text-base font-extrabold sm:text-2xl"
            >
              Morya Gruh Udyog
            </Link>

            <Link
              href="/#products"
              className="shrink-0 text-xs font-semibold text-white/80 transition hover:text-white sm:text-sm"
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>

      </header>

      {/* MAIN */}

      <section className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-12">

        {/* TITLE */}

        <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">

          <div className="min-w-0">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a017] sm:text-sm sm:tracking-[0.18em]">
              Your Selection
            </p>

            <h1 className="mt-1 break-words text-2xl font-extrabold leading-tight text-[#7b1e1e] sm:text-4xl lg:text-5xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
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
            className="min-h-[44px] w-full rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:w-auto"
          >
            Clear Cart
          </button>

        </div>

        {/* CONTENT */}

        <div className="grid w-full min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

          {/* PRODUCTS */}

          <div className="min-w-0 space-y-4 lg:col-span-2">

            {cart.map((item) => {

              const safeImage =
                item.image &&
                item.image.trim() !== ""
                  ? item.image
                  : "/products/Bhajani%20Chakli.jpg";

              return (
                <div
                  key={item.id}
                  className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#eadfd5] bg-white p-3 shadow-sm sm:rounded-3xl sm:p-5"
                >

                  <div className="flex min-w-0 gap-3 sm:gap-4">

                    {/* IMAGE */}

                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f7f5f1] sm:h-32 sm:w-32 sm:rounded-2xl">

                      <Image
                        src={safeImage}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 80px, 128px"
                        className="object-cover"
                      />

                    </div>

                    {/* DETAILS */}

                    <div className="min-w-0 flex-1">

                      <div className="flex min-w-0 items-start justify-between gap-2">

                        <div className="min-w-0">

                          <h2 className="break-words text-sm font-extrabold leading-5 text-[#7b1e1e] sm:text-xl sm:leading-6">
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

                          {item.weight && (
                            <p className="mt-1 break-words text-[11px] text-gray-500 sm:text-xs">
                              {item.weight}
                            </p>
                          )}

                        </div>

                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.id
                            )
                          }
                          className="min-h-[36px] shrink-0 rounded-full px-2 text-[11px] font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-700 sm:px-3 sm:text-sm"
                        >
                          Remove
                        </button>

                      </div>

                      {/* QUANTITY + TOTAL */}

                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex w-fit items-center overflow-hidden rounded-full border border-[#eadfd5]">

                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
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
                            className="flex h-9 w-9 items-center justify-center text-lg font-bold text-[#7b1e1e] transition hover:bg-[#fff8e8] sm:h-10 sm:w-10"
                          >
                            −
                          </button>

                          <span className="flex h-9 min-w-9 items-center justify-center text-sm font-bold sm:h-10 sm:min-w-10">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity +
                                  1
                              )
                            }
                            className="flex h-9 w-9 items-center justify-center text-lg font-bold text-[#7b1e1e] transition hover:bg-[#fff8e8] sm:h-10 sm:w-10"
                          >
                            +
                          </button>

                        </div>

                        <p className="text-left text-base font-extrabold text-[#7b1e1e] sm:text-right sm:text-lg">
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

          <aside className="h-fit min-w-0 lg:sticky lg:top-24">

            <div className="w-full rounded-2xl border border-[#eadfd5] bg-white p-5 shadow-lg sm:rounded-3xl sm:p-6">

              <h2 className="text-xl font-extrabold text-[#7b1e1e] sm:text-2xl">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4 sm:mt-6">

                <div className="flex items-center justify-between gap-3 text-sm text-gray-600 sm:text-base">
                  <span>Items</span>

                  <span className="font-semibold">
                    {itemCount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm text-gray-600 sm:text-base">
                  <span>Subtotal</span>

                  <span className="font-semibold">
                    ₹
                    {total.toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#eadfd5] pt-4 text-lg font-extrabold text-[#7b1e1e] sm:text-xl">

                  <span>Total</span>

                  <span className="shrink-0">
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
                className="mt-6 flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#7b1e1e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5e1515] sm:mt-7 sm:text-base"
              >
                Proceed to Checkout
                <span className="ml-2">→</span>
              </Link>

              <div className="mt-4 rounded-xl bg-[#fff8e8] p-3.5 text-center">
                <p className="text-xs leading-5 text-gray-500">
                  🔒 Secure UPI payment available at checkout
                </p>
              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}