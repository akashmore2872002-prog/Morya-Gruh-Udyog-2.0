"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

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
   * Wait for CartContext/localStorage to hydrate.
   *
   * This prevents the checkout page from incorrectly
   * displaying "Loading your cart..." or treating the
   * cart as empty during the first render.
   */
  useEffect(() => {
    setMounted(true);
  }, []);

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  /*
   * =====================================================
   * LOADING
   * =====================================================
   */

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="text-4xl">⏳</div>

          <p className="mt-3 text-gray-500">
            Preparing checkout...
          </p>
        </div>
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
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md w-full">

          <div className="text-6xl">
            🛒
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Your Cart Is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Add some delicious Morya products before checkout.
          </p>

          <Link
            href="/"
            className="inline-block mt-7 bg-[#7b1e1e] text-white px-7 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            Continue Shopping
          </Link>

        </div>
      </main>
    );
  }

  /*
   * =====================================================
   * CREATE ORDER
   * =====================================================
   */

  const submitOrder = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanAddress = address.trim();
    const cleanCity = city.trim();
    const cleanState = state.trim();
    const cleanPincode = pincode.replace(/\D/g, "");

    if (!cleanName) {
      setError("Please enter your full name.");
      return;
    }

    if (cleanPhone.length !== 10) {
      setError(
        "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    if (!cleanAddress) {
      setError("Please enter your delivery address.");
      return;
    }

    if (!cleanCity) {
      setError("Please enter your city.");
      return;
    }

    if (!cleanState) {
      setError("Please enter your state.");
      return;
    }

    if (cleanPincode.length !== 6) {
      setError(
        "Please enter a valid 6-digit pincode."
      );
      return;
    }

    if (total <= 0) {
      setError("Invalid order amount.");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customer: {
          name: cleanName,
          phone: cleanPhone,
          address: cleanAddress,
          city: cleanCity,
          state: cleanState,
          pincode: cleanPincode,
        },

        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
          image: item.image,
        })),

        total,
      };

      console.log(
        "Creating Morya order:",
        orderData
      );

      const response = await fetch(
        "/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      console.log(
        "Morya order response:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Unable to create your order."
        );
      }

      if (!data.success) {
        throw new Error(
          "Order creation was not successful."
        );
      }

      if (!data.order?.id) {
        throw new Error(
          "Morya Order ID was not returned by the server."
        );
      }

      if (!data.razorpay?.orderId) {
        throw new Error(
          "Razorpay Order ID was not returned by the server."
        );
      }

      if (!data.razorpay?.keyId) {
        throw new Error(
          "Razorpay Key ID was not returned by the server."
        );
      }

      /*
       * IMPORTANT:
       *
       * DO NOT clear the cart here.
       *
       * Customer has not paid yet.
       */

      const paymentUrl =
        `/payment?orderId=${encodeURIComponent(
          data.order.id
        )}` +
        `&amount=${encodeURIComponent(
          String(data.order.total)
        )}` +
        `&razorpayOrderId=${encodeURIComponent(
          data.razorpay.orderId
        )}` +
        `&keyId=${encodeURIComponent(
          data.razorpay.keyId
        )}` +
        `&razorpayAmount=${encodeURIComponent(
          String(data.razorpay.amount)
        )}` +
        `&currency=${encodeURIComponent(
          data.razorpay.currency || "INR"
        )}`;

      console.log(
        "Going to payment page:",
        paymentUrl
      );

      /*
       * HARD NAVIGATION
       *
       * This avoids any stale checkout state
       * preventing the payment page from loading.
       */

      window.location.assign(paymentUrl);

    } catch (error) {
      console.error(
        "Checkout order error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while creating your order."
      );

      setLoading(false);
    }
  };

  /*
   * =====================================================
   * CHECKOUT PAGE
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
            Secure Checkout
          </p>

        </div>

      </header>

      {/* CONTENT */}

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* CUSTOMER DETAILS */}

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6 sm:p-8">

            <h1 className="text-3xl font-extrabold text-[#7b1e1e]">
              Checkout
            </h1>

            <p className="mt-2 text-gray-500">
              Enter your delivery details before payment.
            </p>

            {/* ERROR */}

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">

                <p className="font-bold">
                  Checkout Error
                </p>

                <p className="text-sm mt-1">
                  {error}
                </p>

              </div>
            )}

            <form
              onSubmit={submitOrder}
              className="mt-8 space-y-5"
            >

              {/* NAME */}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10)
                    )
                  }
                  required
                  placeholder="10-digit mobile number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />
              </div>

              {/* ADDRESS */}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Delivery Address
                </label>

                <textarea
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  required
                  rows={4}
                  placeholder="House / Flat / Street / Area"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] resize-none"
                />
              </div>

              {/* CITY + STATE */}

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    value={city}
                    onChange={(e) =>
                      setCity(e.target.value)
                    }
                    required
                    placeholder="City"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    value={state}
                    onChange={(e) =>
                      setState(e.target.value)
                    }
                    required
                    placeholder="State"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                  />
                </div>

              </div>

              {/* PINCODE */}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Pincode
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  value={pincode}
                  onChange={(e) =>
                    setPincode(
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6)
                    )
                  }
                  required
                  placeholder="6-digit pincode"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />
              </div>

              {/* CONTINUE TO PAYMENT */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#7b1e1e] text-white py-4 rounded-full font-extrabold text-lg hover:bg-[#5e1515] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Opening Payment..."
                  : `Continue To Payment • ₹${total}`}
              </button>

            </form>

          </div>

          {/* ORDER SUMMARY */}

          <aside className="bg-white rounded-3xl shadow-sm p-6 h-fit">

            <h2 className="text-xl font-extrabold text-[#7b1e1e]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex justify-between gap-4"
                >

                  <div>
                    <p className="font-bold text-gray-800">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold">
                    ₹
                    {Number(item.price) *
                      Number(item.quantity)}
                  </p>

                </div>
              ))}

            </div>

            <div className="border-t mt-6 pt-5 flex justify-between text-xl font-extrabold text-[#7b1e1e]">

              <span>
                Total
              </span>

              <span>
                ₹{total}
              </span>

            </div>

            <div className="mt-6 bg-[#fff8e8] rounded-xl p-4">

              <p className="text-sm font-bold text-[#7b1e1e]">
                📱 UPI Payment
              </p>

              <p className="text-xs text-gray-600 mt-1">
                Continue to Razorpay Checkout to pay
                using UPI, Google Pay, PhonePe, Paytm,
                cards and other supported methods.
              </p>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}