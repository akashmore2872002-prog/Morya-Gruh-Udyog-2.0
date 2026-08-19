"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

declare global {
  interface Window {
    Razorpay: new (
      options: RazorpayOptions
    ) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;

  theme?: {
    color?: string;
  };

  config?: {
    display?: {
      blocks?: {
        upi_first?: {
          name: string;
          instruments: {
            method: string;
          }[];
        };

        other_methods?: {
          name: string;
          instruments: {
            method: string;
          }[];
        };
      };

      sequence?: string[];

      preferences?: {
        show_default_blocks?: boolean;
      };
    };
  };

  handler: (
    response: RazorpayResponse
  ) => void;

  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;

  on?: (
    event: string,
    callback: (response: unknown) => void
  ) => void;
}

export default function PaymentPage() {
  const searchParams = useSearchParams();

  /*
   * IMPORTANT:
   *
   * This payment page DOES NOT use CartContext.
   *
   * It only uses the payment information passed
   * through the URL by the checkout page.
   */

  const orderId =
    searchParams.get("orderId");

  const amount =
    Number(searchParams.get("amount")) || 0;

  const razorpayOrderId =
    searchParams.get("razorpayOrderId");

  const keyId =
    searchParams.get("keyId");

  const razorpayAmount =
    Number(
      searchParams.get("razorpayAmount")
    ) || 0;

  const currency =
    searchParams.get("currency") || "INR";

  const [loading, setLoading] =
    useState(false);

  const [verifying, setVerifying] =
    useState(false);

  const [error, setError] =
    useState("");

  const [cancelled, setCancelled] =
    useState(false);

  /*
   * =====================================================
   * LOAD RAZORPAY SCRIPT
   * =====================================================
   */

  useEffect(() => {
    if (
      typeof window === "undefined"
    ) {
      return;
    }

    if (
      document.getElementById(
        "razorpay-checkout-script"
      )
    ) {
      return;
    }

    const script =
      document.createElement("script");

    script.id =
      "razorpay-checkout-script";

    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.async = true;

    document.body.appendChild(script);
  }, []);

  /*
   * =====================================================
   * VALIDATE PAYMENT INFORMATION
   * =====================================================
   */

  useEffect(() => {
    if (!orderId) {
      setError(
        "Payment Order ID is missing."
      );

      return;
    }

    if (!amount || amount <= 0) {
      setError(
        "Invalid payment amount."
      );

      return;
    }

    if (!razorpayOrderId) {
      setError(
        "Razorpay Order ID is missing."
      );

      return;
    }

    if (!keyId) {
      setError(
        "Razorpay Key ID is missing."
      );

      return;
    }
  }, [
    orderId,
    amount,
    razorpayOrderId,
    keyId,
  ]);

  /*
   * =====================================================
   * START PAYMENT
   * =====================================================
   */

  const startPayment = async () => {
    try {
      setLoading(true);
      setError("");
      setCancelled(false);

      /*
       * Validate required payment information.
       */

      if (!orderId) {
        throw new Error(
          "Payment Order ID is missing."
        );
      }

      if (!amount || amount <= 0) {
        throw new Error(
          "Invalid payment amount."
        );
      }

      if (!razorpayOrderId) {
        throw new Error(
          "Razorpay Order ID is missing."
        );
      }

      if (!keyId) {
        throw new Error(
          "Razorpay Key ID is missing."
        );
      }

      /*
       * Wait for Razorpay Checkout.
       */

      if (!window.Razorpay) {
        await new Promise<void>(
          (resolve, reject) => {
            let attempts = 0;

            const interval =
              setInterval(() => {
                attempts++;

                if (
                  window.Razorpay
                ) {
                  clearInterval(
                    interval
                  );

                  resolve();

                  return;
                }

                if (
                  attempts >= 100
                ) {
                  clearInterval(
                    interval
                  );

                  reject(
                    new Error(
                      "Razorpay Checkout could not be loaded. Please refresh the page and try again."
                    )
                  );
                }
              }, 100);
          }
        );
      }

      /*
       * Use the Razorpay Order created
       * by our server.
       */

      const checkoutAmount =
        razorpayAmount > 0
          ? razorpayAmount
          : Math.round(
              amount * 100
            );

      /*
       * Razorpay Checkout options.
       *
       * UPI is placed FIRST.
       */

      const options: RazorpayOptions = {
        key: keyId,

        amount:
          checkoutAmount,

        currency:
          currency || "INR",

        name:
          "Morya Gruh Udyog",

        description:
          `Payment for Morya Order ${orderId}`,

        order_id:
          razorpayOrderId,

        theme: {
          color: "#7b1e1e",
        },

        /*
         * =================================================
         * PAYMENT METHOD PRIORITY
         * =================================================
         *
         * UPI first.
         *
         * Other methods remain available.
         */

        config: {
          display: {
            blocks: {
              upi_first: {
                name:
                  "Pay via UPI",

                instruments: [
                  {
                    method: "upi",
                  },
                ],
              },

              other_methods: {
                name:
                  "Other Payment Options",

                instruments: [
                  {
                    method: "card",
                  },
                  {
                    method:
                      "netbanking",
                  },
                  {
                    method:
                      "wallet",
                  },
                  {
                    method:
                      "paylater",
                  },
                ],
              },
            },

            sequence: [
              "block.upi_first",
              "block.other_methods",
            ],

            preferences: {
              show_default_blocks:
                false,
            },
          },
        },

        /*
         * =================================================
         * PAYMENT SUCCESS
         * =================================================
         */

        handler: async (
          response
        ) => {
          try {
            setVerifying(true);
            setError("");

            /*
             * Send Razorpay response to
             * our server.
             */

            const verifyResponse =
              await fetch(
                "/api/payment/verify",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({
                    orderId,

                    razorpayOrderId:
                      response.razorpay_order_id,

                    razorpayPaymentId:
                      response.razorpay_payment_id,

                    razorpaySignature:
                      response.razorpay_signature,
                  }),
                }
              );

            const verifyData =
              await verifyResponse.json();

            /*
             * Payment verification failed.
             */

            if (
              !verifyResponse.ok
            ) {
              throw new Error(
                verifyData.error ||
                  "Payment verification failed."
              );
            }

            /*
             * Payment successfully verified.
             *
             * Now go to success page.
             */

            window.location.href =
              `/success?orderId=${encodeURIComponent(
                orderId
              )}`;
          } catch (error) {
            console.error(
              "Payment verification error:",
              error
            );

            setError(
              error instanceof Error
                ? error.message
                : "Payment verification failed."
            );
          } finally {
            setVerifying(false);
          }
        },

        /*
         * =================================================
         * PAYMENT WINDOW CLOSED
         * =================================================
         */

        modal: {
          ondismiss: () => {
            setLoading(false);

            setCancelled(true);
          },
        },
      };

      /*
       * Create Razorpay instance.
       */

      const razorpay =
        new window.Razorpay(
          options
        );

      /*
       * Open Razorpay Checkout.
       */

      razorpay.open();
    } catch (error) {
      console.error(
        "Razorpay payment error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to start payment."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * =====================================================
   * MISSING PAYMENT INFORMATION
   * =====================================================
   *
   * This is NOT a cart page.
   *
   * If somebody directly opens /payment without
   * an order, we simply show a payment-link error.
   */

  if (
    !orderId ||
    !amount ||
    !razorpayOrderId ||
    !keyId
  ) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">

        <div className="bg-white rounded-3xl shadow-lg p-8 sm:p-10 text-center max-w-lg w-full">

          <div className="text-5xl">
            ⚠️
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Payment Information Missing
          </h1>

          <p className="mt-3 text-gray-500">
            This payment page must be opened
            from checkout after creating an
            order.
          </p>

          {error && (
            <div className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
              {error}
            </div>
          )}

          <Link
            href="/"
            className="inline-block mt-7 bg-[#7b1e1e] text-white px-7 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            Back to Morya
          </Link>

        </div>

      </main>
    );
  }

  /*
   * =====================================================
   * PAYMENT PAGE
   * =====================================================
   */

  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* HEADER */}

      <header className="bg-[#24120f] text-white">

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5">

          <Link
            href="/"
            className="text-xl font-extrabold"
          >
            Morya Gruh Udyog
          </Link>

          <p className="text-sm text-white/50 mt-1">
            Secure Payment
          </p>

        </div>

      </header>


      {/* PAYMENT CONTENT */}

      <section className="max-w-2xl mx-auto px-5 py-10 sm:py-14">

        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-10">

          {/* TITLE */}

          <div className="text-center">

            <div className="text-5xl">
              💳
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-[#7b1e1e]">
              Complete Your Payment
            </h1>

            <p className="mt-2 text-gray-500">
              Secure payment powered by Razorpay
            </p>

          </div>


          {/* ORDER SUMMARY */}

          <div className="mt-8 bg-gray-50 rounded-2xl p-5">

            <div className="flex justify-between gap-4">

              <span className="text-gray-500">
                Order ID
              </span>

              <span className="font-bold text-right break-all">
                {orderId}
              </span>

            </div>


            <div className="mt-5 flex justify-between items-center">

              <span className="text-gray-500">
                Amount
              </span>

              <span className="text-3xl font-extrabold text-[#7b1e1e]">
                ₹{amount}
              </span>

            </div>

          </div>


          {/* UPI PRIORITY */}

          <div className="mt-6 bg-[#fff8e8] border border-[#f1dfb2] rounded-2xl p-5">

            <div className="flex items-start gap-3">

              <div className="text-3xl">
                📱
              </div>

              <div>

                <p className="font-extrabold text-[#7b1e1e]">
                  UPI Payment Available
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  Pay using UPI and supported
                  payment apps such as Google Pay,
                  PhonePe, Paytm and other available
                  UPI options.
                </p>

              </div>

            </div>

          </div>


          {/* ERROR */}

          {error && (

            <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">

              <p className="font-bold">
                Payment Error
              </p>

              <p className="text-sm mt-1">
                {error}
              </p>

            </div>

          )}


          {/* CANCELLED */}

          {cancelled &&
            !error && (

              <div className="mt-6 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl p-4">

                <p className="font-bold">
                  Payment was not completed
                </p>

                <p className="text-sm mt-1">
                  Your order is still pending.
                  You can try the payment again.
                </p>

              </div>
            )}


          {/* PAY BUTTON */}

          <button
            type="button"
            onClick={startPayment}
            disabled={
              loading ||
              verifying
            }
            className="w-full mt-8 bg-[#7b1e1e] text-white py-4 rounded-full font-extrabold text-lg hover:bg-[#5e1515] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >

            {verifying
              ? "Verifying Payment..."
              : loading
              ? "Opening Payment..."
              : `Pay ₹${amount}`}

          </button>


          {/* PAYMENT METHODS */}

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">

            <div className="border rounded-xl p-3 text-center">

              <div className="text-xl">
                📱
              </div>

              <p className="text-xs font-bold mt-1">
                UPI
              </p>

            </div>

            <div className="border rounded-xl p-3 text-center">

              <div className="text-xl">
                💳
              </div>

              <p className="text-xs font-bold mt-1">
                Card
              </p>

            </div>

            <div className="border rounded-xl p-3 text-center">

              <div className="text-xl">
                🏦
              </div>

              <p className="text-xs font-bold mt-1">
                Net Banking
              </p>

            </div>

            <div className="border rounded-xl p-3 text-center">

              <div className="text-xl">
                💰
              </div>

              <p className="text-xs font-bold mt-1">
                Wallet
              </p>

            </div>

          </div>


          {/* SECURITY */}

          <div className="mt-7 text-center">

            <p className="text-xs text-gray-400">
              🔒 Secure payment powered by Razorpay
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Your order is confirmed only after
              Razorpay payment verification succeeds.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}