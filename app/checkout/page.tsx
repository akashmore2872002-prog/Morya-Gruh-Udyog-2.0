"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();

  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================
     WAIT FOR CART
  ========================= */

  useEffect(() => {
    setMounted(true);
  }, []);

  /* =========================
     TOTAL
  ========================= */

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price) *
        Number(item.quantity),
    0
  );

  /* =========================
     LOADING
  ========================= */

  if (!mounted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f1] px-4">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.5,
          }}
          className="text-center"
        >
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-5xl"
          >
            🛍️
          </motion.div>

          <p className="mt-4 text-sm text-gray-500 sm:text-base">
            Preparing your checkout...
          </p>
        </motion.div>
      </main>
    );
  }

  /* =========================
     EMPTY CART
  ========================= */

  if (cart.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f1] px-4 py-8 sm:px-5">

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-lg sm:rounded-3xl sm:p-10"
        >

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-5xl sm:text-6xl"
          >
            🛒
          </motion.div>

          <h1 className="mt-5 text-2xl font-extrabold leading-tight text-[#7b1e1e] sm:text-3xl">
            Your Cart Is Empty
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500 sm:text-base">
            Add some delicious Morya products before checkout.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#7b1e1e] px-6 py-3 font-bold text-white transition hover:bg-[#5e1515] sm:w-auto sm:px-7"
          >
            Continue Shopping
          </Link>

        </motion.div>

      </main>
    );
  }

  /* =========================
     SUBMIT ORDER
  ========================= */

  const submitOrder = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    const cleanName =
      name.trim();

    const cleanPhone =
      phone.replace(/\D/g, "");

    const cleanAddress =
      address.trim();

    const cleanCity =
      city.trim();

    const cleanState =
      state.trim();

    const cleanPincode =
      pincode.replace(/\D/g, "");

    /* =========================
       VALIDATION
    ========================= */

    if (!cleanName) {
      setError(
        "Please enter your full name."
      );
      return;
    }

    if (cleanPhone.length !== 10) {
      setError(
        "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    if (!cleanAddress) {
      setError(
        "Please enter your delivery address."
      );
      return;
    }

    if (!cleanCity) {
      setError(
        "Please enter your city."
      );
      return;
    }

    if (!cleanState) {
      setError(
        "Please enter your state."
      );
      return;
    }

    if (cleanPincode.length !== 6) {
      setError(
        "Please enter a valid 6-digit pincode."
      );
      return;
    }

    if (total <= 0) {
      setError(
        "Invalid order amount."
      );
      return;
    }

    /* =========================
       CREATE ORDER
    ========================= */

    try {
      setLoading(true);

      const orderId =
        "MORYA-" +
        Date.now();

      const itemLines = cart
        .map((item, index) => {
          const itemPrice =
            Number(item.price);

          const itemQuantity =
            Number(item.quantity);

          const itemTotal =
            itemPrice *
            itemQuantity;

          return (
            `${index + 1}. ${item.name}\n` +
            `   Quantity: ${itemQuantity}\n` +
            `   Price: ₹${itemPrice}\n` +
            `   Item Total: ₹${itemTotal}`
          );
        })
        .join("\n\n");

      const whatsappMessage =
        `🌸 *MORYA GRUH UDYOG - NEW ORDER* 🌸\n\n` +

        `🧾 *ORDER ID*\n` +
        `${orderId}\n\n` +

        `👤 *CUSTOMER DETAILS*\n` +
        `Name: ${cleanName}\n` +
        `Phone: ${cleanPhone}\n\n` +

        `📍 *DELIVERY ADDRESS*\n` +
        `${cleanAddress}\n` +
        `${cleanCity}, ${cleanState}\n` +
        `Pincode: ${cleanPincode}\n\n` +

        `🛍️ *ORDER DETAILS*\n\n` +
        `${itemLines}\n\n` +

        `━━━━━━━━━━━━━━━━━━\n` +
        `💰 *TOTAL: ₹${total}*\n` +
        `━━━━━━━━━━━━━━━━━━\n\n` +

        `📦 *Payment:* Payment on Delivery\n\n` +

        `Please confirm my order. 🙏\n\n` +

        `Thank you for choosing Morya Gruh Udyog! 🌸`;

      /*
       * WhatsApp number.
       * Country code + number, digits only.
       */

      const whatsappNumber =
        "918830042236";

      const whatsappUrl =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(
          whatsappMessage
        );

      clearCart();

      window.location.href =
        whatsappUrl;

    } catch (err) {
      console.error(
        "WhatsApp checkout error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while creating your order."
      );

      setLoading(false);
    }
  };

  /* =========================
     PAGE
  ========================= */

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5f1]">

      {/* BACKGROUND */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#7b1e1e]/5 blur-3xl sm:h-72 sm:w-72"
        />

        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-24 top-1/2 h-64 w-64 rounded-full bg-[#d4a017]/5 blur-3xl sm:h-80 sm:w-80"
        />

      </div>

      {/* HEADER */}

      <motion.header
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="relative bg-[#24120f] text-white shadow-md"
      >

        <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">

          <Link href="/">
            <motion.div
              whileHover={{
                x: 5,
              }}
              transition={{
                duration: 0.2,
              }}
              className="inline-block cursor-pointer"
            >

              <div className="text-lg font-extrabold sm:text-xl">
                Morya Gruh Udyog
              </div>

              <p className="mt-1 text-xs text-white/50 sm:text-sm">
                Order Checkout
              </p>

            </motion.div>
          </Link>

        </div>

      </motion.header>

      {/* MAIN CONTENT */}

      <section className="relative mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

          {/* LEFT CHECKOUT FORM */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="min-w-0 lg:col-span-2"
          >

            <motion.div
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.25,
              }}
              className="rounded-2xl border border-black/[0.03] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 lg:p-8"
            >

              {/* TITLE */}

              <div className="flex min-w-0 items-start gap-3 sm:gap-4">

                <motion.div
                  animate={{
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                  className="shrink-0 text-3xl sm:text-4xl"
                >
                  🛍️
                </motion.div>

                <div className="min-w-0">

                  <h1 className="text-2xl font-extrabold leading-tight text-[#7b1e1e] sm:text-3xl">
                    Checkout
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
                    Enter your delivery details to place your order.
                  </p>

                </div>

              </div>

              {/* ERROR */}

              {error && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 sm:mt-6"
                >

                  <p className="font-bold">
                    Checkout Error
                  </p>

                  <p className="mt-1 break-words text-sm">
                    {error}
                  </p>

                </motion.div>
              )}

              {/* FORM */}

              <form
                onSubmit={submitOrder}
                className="mt-6 space-y-5 sm:mt-8"
              >

                {/* NAME */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1,
                  }}
                >

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Full Name
                  </label>

                  <motion.input
                    whileFocus={{
                      scale: 1.01,
                    }}
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                  />

                </motion.div>

                {/* PHONE */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.18,
                  }}
                >

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Mobile Number
                  </label>

                  <motion.input
                    whileFocus={{
                      scale: 1.01,
                    }}
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) =>
                      setPhone(
                        e.target.value
                          .replace(
                            /\D/g,
                            ""
                          )
                          .slice(
                            0,
                            10
                          )
                      )
                    }
                    required
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                  />

                </motion.div>

                {/* ADDRESS */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.26,
                  }}
                >

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Delivery Address
                  </label>

                  <motion.textarea
                    whileFocus={{
                      scale: 1.01,
                    }}
                    value={address}
                    onChange={(e) =>
                      setAddress(
                        e.target.value
                      )
                    }
                    required
                    rows={4}
                    autoComplete="street-address"
                    placeholder="House / Flat / Street / Area"
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                  />

                </motion.div>

                {/* CITY + STATE */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.34,
                  }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >

                  {/* CITY */}

                  <div>

                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      City
                    </label>

                    <motion.input
                      whileFocus={{
                        scale: 1.01,
                      }}
                      type="text"
                      value={city}
                      onChange={(e) =>
                        setCity(
                          e.target.value
                        )
                      }
                      required
                      autoComplete="address-level2"
                      placeholder="City"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                    />

                  </div>

                  {/* STATE */}

                  <div>

                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      State
                    </label>

                    <motion.input
                      whileFocus={{
                        scale: 1.01,
                      }}
                      type="text"
                      value={state}
                      onChange={(e) =>
                        setState(
                          e.target.value
                        )
                      }
                      required
                      autoComplete="address-level1"
                      placeholder="State"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                    />

                  </div>

                </motion.div>

                {/* PINCODE */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.42,
                  }}
                >

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Pincode
                  </label>

                  <motion.input
                    whileFocus={{
                      scale: 1.01,
                    }}
                    type="text"
                    inputMode="numeric"
                    value={pincode}
                    onChange={(e) =>
                      setPincode(
                        e.target.value
                          .replace(
                            /\D/g,
                            ""
                          )
                          .slice(
                            0,
                            6
                          )
                      )
                    }
                    required
                    autoComplete="postal-code"
                    placeholder="6-digit pincode"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                  />

                </motion.div>

                {/* WHATSAPP BUTTON */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.5,
                  }}
                  className="pt-1 sm:pt-2"
                >

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={
                      loading
                        ? {}
                        : {
                            scale: 1.015,
                            boxShadow:
                              "0 12px 30px rgba(123,30,30,0.20)",
                          }
                    }
                    whileTap={
                      loading
                        ? {}
                        : {
                            scale: 0.97,
                          }
                    }
                    className="relative w-full overflow-hidden rounded-full bg-[#7b1e1e] px-5 py-3.5 text-base font-extrabold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-lg"
                  >

                    <span className="relative flex items-center justify-center gap-2">

                      {loading ? (
                        <>
                          <motion.span
                            animate={{
                              rotate: 360,
                            }}
                            transition={{
                              duration: 0.8,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            ⏳
                          </motion.span>

                          Opening WhatsApp...
                        </>
                      ) : (
                        <>
                          <motion.span
                            animate={{
                              scale: [
                                1,
                                1.15,
                                1,
                              ],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          >
                            📱
                          </motion.span>

                          Confirm Order & WhatsApp
                        </>
                      )}

                    </span>

                  </motion.button>

                </motion.div>

                <p className="text-center text-xs leading-5 text-gray-500 sm:text-sm">
                  📱 WhatsApp will open with your complete order details.
                </p>

              </form>

            </motion.div>

          </motion.div>

          {/* RIGHT ORDER SUMMARY */}

          <motion.aside
            initial={{
              opacity: 0,
              x: 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: "easeOut",
            }}
            className="h-fit min-w-0"
          >

            <motion.div
              whileHover={{
                y: -4,
              }}
              transition={{
                duration: 0.25,
              }}
              className="rounded-2xl border border-black/[0.03] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6"
            >

              {/* TITLE */}

              <div className="flex items-center gap-3">

                <motion.div
                  animate={{
                    y: [0, -4, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="shrink-0 text-2xl sm:text-3xl"
                >
                  🛒
                </motion.div>

                <h2 className="text-xl font-extrabold text-[#7b1e1e] sm:text-2xl">
                  Order Summary
                </h2>

              </div>

              {/* PRODUCTS */}

              <div className="mt-5 space-y-2 sm:mt-6 sm:space-y-3">

                {cart.map(
                  (item, index) => (
                    <motion.div
                      key={`${item.id}-${index}`}
                      initial={{
                        opacity: 0,
                        x: 15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.4,
                        delay:
                          0.25 +
                          index * 0.1,
                      }}
                      whileHover={{
                        x: 4,
                      }}
                      className="flex min-w-0 items-start justify-between gap-3 rounded-xl p-3 transition hover:bg-[#f7f5f1]"
                    >

                      <div className="min-w-0">

                        <p className="break-words text-sm font-bold text-gray-800 sm:text-base">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                          ₹{item.price} ×{" "}
                          {item.quantity}
                        </p>

                      </div>

                      <p className="shrink-0 whitespace-nowrap text-sm font-bold sm:text-base">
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

                    </motion.div>
                  )
                )}

              </div>

              {/* TOTAL */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.6,
                }}
                className="mt-5 flex items-center justify-between border-t pt-4 text-lg font-extrabold text-[#7b1e1e] sm:mt-6 sm:pt-5 sm:text-xl"
              >

                <span>
                  Total
                </span>

                <motion.span
                  key={total}
                  initial={{
                    scale: 1.15,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                >
                  ₹
                  {total.toLocaleString(
                    "en-IN"
                  )}
                </motion.span>

              </motion.div>

              {/* WHATSAPP INFO */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.75,
                }}
                whileHover={{
                  scale: 1.02,
                }}
                className="mt-5 rounded-2xl border border-green-100 bg-[#eafaf0] p-3.5 sm:mt-6 sm:p-4"
              >

                <div className="flex items-start gap-3">

                  <motion.div
                    animate={{
                      scale: [
                        1,
                        1.1,
                        1,
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="shrink-0 text-xl sm:text-2xl"
                  >
                    📱
                  </motion.div>

                  <div className="min-w-0">

                    <p className="text-sm font-extrabold text-green-700">
                      WhatsApp Order
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-600 sm:leading-relaxed">
                      No online payment is required. Your order details will be sent directly to Morya on WhatsApp.
                    </p>

                  </div>

                </div>

              </motion.div>

              {/* PAYMENT */}

              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.9,
                }}
                className="mt-4 flex items-start gap-2 text-xs leading-5 text-gray-500"
              >

                <span className="shrink-0">
                  📦
                </span>

                <span>
                  Payment can be arranged directly with Morya.
                </span>

              </motion.div>

            </motion.div>

          </motion.aside>

        </div>

      </section>

    </main>
  );
}