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

  /*
   * =====================================================
   * WAIT FOR CART TO LOAD
   * =====================================================
   */

  useEffect(() => {
    setMounted(true);
  }, []);

  /*
   * =====================================================
   * CALCULATE TOTAL
   * =====================================================
   */

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price) *
        Number(item.quantity),
    0
  );

  /*
   * =====================================================
   * LOADING SCREEN
   * =====================================================
   */

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">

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

          <p className="mt-4 text-gray-500">
            Preparing your checkout...
          </p>

        </motion.div>

      </main>
    );
  }

  /*
   * =====================================================
   * EMPTY CART
   * =====================================================
   */

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">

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
          className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md w-full"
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
            className="text-6xl"
          >
            🛒
          </motion.div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Your Cart Is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Add some delicious Morya products before checkout.
          </p>

          <Link
            href="/"
            className="inline-block mt-7"
          >

            <motion.span
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="inline-block bg-[#7b1e1e] text-white px-7 py-3 rounded-full font-bold"
            >
              Continue Shopping
            </motion.span>

          </Link>

        </motion.div>

      </main>
    );
  }

  /*
   * =====================================================
   * SUBMIT ORDER
   * =====================================================
   */

  const submitOrder = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    /*
     * Clean customer information.
     */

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

    /*
     * =================================================
     * VALIDATION
     * =================================================
     */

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

    /*
     * =================================================
     * CREATE WHATSAPP ORDER
     * =================================================
     */

    try {
      setLoading(true);

      /*
       * Generate local Morya order ID.
       */

      const orderId =
        "MORYA-" +
        Date.now();

      /*
       * Create product lines.
       */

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

      /*
       * =================================================
       * WHATSAPP MESSAGE
       * =================================================
       */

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
       * =================================================
       * IMPORTANT
       * =================================================
       *
       * Replace the number below with your
       * actual Morya WhatsApp number.
       *
       * Example:
       *
       * 919876543210
       *
       * Do NOT use:
       * +91
       * spaces
       * hyphens
       */

      const whatsappNumber =
        "8830042236";

      /*
       * Create WhatsApp URL.
       */

      const whatsappUrl =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(
          whatsappMessage
        );

      /*
       * Clear cart.
       */

      clearCart();

      /*
       * Open WhatsApp.
       */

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

  /*
   * =====================================================
   * PAGE
   * =====================================================
   */

  return (
    <main className="min-h-screen bg-[#f7f5f1] overflow-hidden">

      {/* =================================================
          ANIMATED BACKGROUND
      ================================================= */}

      <div className="fixed inset-0 pointer-events-none overflow-hidden">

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
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#7b1e1e]/5 blur-3xl"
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
          className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#d4a017]/5 blur-3xl"
        />

      </div>

      {/* =================================================
          HEADER
      ================================================= */}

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

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5">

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

              <div className="text-xl font-extrabold">
                Morya Gruh Udyog
              </div>

              <p className="text-sm text-white/50 mt-1">
                Order Checkout
              </p>

            </motion.div>

          </Link>

        </div>

      </motion.header>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <section className="relative max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* =================================================
              LEFT CHECKOUT FORM
          ================================================= */}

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
            className="lg:col-span-2"
          >

            <motion.div
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.25,
              }}
              className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 border border-black/[0.03]"
            >

              {/* TITLE */}

              <div className="flex items-start gap-4">

                <motion.div
                  animate={{
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                  className="text-4xl"
                >
                  🛍️
                </motion.div>

                <div>

                  <h1 className="text-3xl font-extrabold text-[#7b1e1e]">
                    Checkout
                  </h1>

                  <p className="mt-2 text-gray-500">
                    Enter your delivery details to place your order.
                  </p>

                </div>

              </div>

              {/* =================================================
                  ERROR MESSAGE
              ================================================= */}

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
                  className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4"
                >

                  <p className="font-bold">
                    Checkout Error
                  </p>

                  <p className="text-sm mt-1">
                    {error}
                  </p>

                </motion.div>

              )}

              {/* =================================================
                  FORM
              ================================================= */}

              <form
                onSubmit={submitOrder}
                className="mt-8 space-y-5"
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

                  <label className="block text-sm font-bold text-gray-700 mb-2">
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
                    placeholder="Enter your full name"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition"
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

                  <label className="block text-sm font-bold text-gray-700 mb-2">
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
                    placeholder="10-digit mobile number"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition"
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

                  <label className="block text-sm font-bold text-gray-700 mb-2">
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
                    placeholder="House / Flat / Street / Area"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition resize-none"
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
                  className="grid sm:grid-cols-2 gap-5"
                >

                  {/* CITY */}

                  <div>

                    <label className="block text-sm font-bold text-gray-700 mb-2">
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
                      placeholder="City"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition"
                    />

                  </div>

                  {/* STATE */}

                  <div>

                    <label className="block text-sm font-bold text-gray-700 mb-2">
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
                      placeholder="State"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition"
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

                  <label className="block text-sm font-bold text-gray-700 mb-2">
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
                    placeholder="6-digit pincode"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 transition"
                  />

                </motion.div>

                {/* =================================================
                    WHATSAPP BUTTON
                ================================================= */}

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
                  className="pt-2"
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
                    className="relative overflow-hidden w-full bg-[#7b1e1e] text-white py-4 rounded-full font-extrabold text-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >

                    {/* BUTTON SHINE */}

                    {!loading && (
                      <motion.span
                        initial={{
                          x: "-120%",
                        }}
                        animate={{
                          x: "120%",
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 4,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-y-0 w-20 bg-white/10 skew-x-12"
                      />
                    )}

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

                <motion.p
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.7,
                  }}
                  className="text-center text-sm text-gray-500"
                >
                  📱 WhatsApp will open with your complete order details.
                </motion.p>

              </form>

            </motion.div>

          </motion.div>

          {/* =================================================
              RIGHT ORDER SUMMARY
          ================================================= */}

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
            className="h-fit"
          >

            <motion.div
              whileHover={{
                y: -4,
              }}
              transition={{
                duration: 0.25,
              }}
              className="bg-white rounded-3xl shadow-sm p-6 border border-black/[0.03]"
            >

              {/* SUMMARY TITLE */}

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
                  className="text-3xl"
                >
                  🛒
                </motion.div>

                <h2 className="text-xl font-extrabold text-[#7b1e1e]">
                  Order Summary
                </h2>

              </div>

              {/* =================================================
                  PRODUCTS
              ================================================= */}

              <div className="mt-6 space-y-3">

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
                          index *
                            0.1,
                      }}
                      whileHover={{
                        x: 4,
                      }}
                      className="flex justify-between gap-4 p-3 rounded-xl hover:bg-[#f7f5f1] transition"
                    >

                      <div>

                        <p className="font-bold text-gray-800">
                          {item.name}
                        </p>

                        <p className="text-sm text-gray-500">
                          ₹{item.price} ×{" "}
                          {item.quantity}
                        </p>

                      </div>

                      <p className="font-bold whitespace-nowrap">
                        ₹
                        {Number(
                          item.price
                        ) *
                          Number(
                            item.quantity
                          )}
                      </p>

                    </motion.div>
                  )
                )}

              </div>

              {/* =================================================
                  TOTAL
              ================================================= */}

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
                className="border-t mt-6 pt-5 flex justify-between text-xl font-extrabold text-[#7b1e1e]"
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
                  ₹{total}
                </motion.span>

              </motion.div>

              {/* =================================================
                  WHATSAPP INFORMATION
              ================================================= */}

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
                className="mt-6 bg-[#eafaf0] border border-green-100 rounded-2xl p-4"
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
                    className="text-2xl"
                  >
                    📱
                  </motion.div>

                  <div>

                    <p className="text-sm font-extrabold text-green-700">
                      WhatsApp Order
                    </p>

                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      No online payment is required.
                      Your order details will be sent
                      directly to Morya on WhatsApp.
                    </p>

                  </div>

                </div>

              </motion.div>

              {/* =================================================
                  PAYMENT INFORMATION
              ================================================= */}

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
                className="mt-4 flex items-center gap-2 text-xs text-gray-500"
              >

                <span>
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