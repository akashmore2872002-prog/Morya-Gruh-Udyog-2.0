"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function OrderForm() {
  const searchParams = useSearchParams();

  const productName =
    searchParams.get("product") || "Bhajani Chakli";

  const price =
    Number(searchParams.get("price")) || 180;

  const initialQuantity =
    Number(searchParams.get("quantity")) || 1;

  const [quantity, setQuantity] = useState(
    Math.max(1, initialQuantity)
  );

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address: "",
  });

  const [submitting, setSubmitting] =
    useState(false);

  const total = price * quantity;

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (submitting) {
      return;
    }

    setSubmitting(true);

    /*
     * ORDER DETAILS
     */

    const message = `Hello Morya Gruh Udyog,

I would like to place an order.

Product: ${productName}
Price: ₹${price}
Quantity: ${quantity}
Total: ₹${total}

Customer Details:
Name: ${customer.name}
Mobile: ${customer.mobile}
Address: ${customer.address}

Please confirm my order and payment details.`;

    /*
     * IMPORTANT:
     *
     * WhatsApp wa.me requires:
     *
     * country code + phone number
     *
     * digits only.
     *
     * India = 91
     *
     * Correct:
     * 918830042236
     *
     * Do NOT use:
     * +91 883 004 2236
     * +918830042236
     * 91 883 004 2236
     */

    const whatsappNumber = "918830042236";

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    /*
     * Open WhatsApp.
     *
     * On mobile this normally opens the
     * WhatsApp application.
     *
     * On desktop it can open WhatsApp Web.
     */

    window.location.href = whatsappUrl;
  };

  return (
    <main className="min-h-screen bg-[#fff8e8] py-10 px-5">

      <div className="max-w-xl mx-auto">

        {/* ORDER CARD */}

        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8">

          {/* HEADER */}

          <div className="text-center">

            <h1 className="text-3xl font-extrabold text-[#7b1e1e]">
              Place Your Order
            </h1>

            <p className="mt-2 text-gray-500">
              Enter your details to continue your order on WhatsApp.
            </p>

          </div>


          {/* PRODUCT */}

          <div className="mt-8 bg-[#fff8e8] rounded-2xl p-5">

            <h2 className="text-xl font-extrabold text-[#24120f]">
              {productName}
            </h2>

            <p className="mt-2 text-gray-600">
              Price: ₹{price}
            </p>


            {/* QUANTITY */}

            <div className="flex items-center gap-5 mt-5">

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1)
                  )
                }
                disabled={submitting}
                className="w-11 h-11 bg-gray-200 rounded-full font-bold text-xl hover:bg-gray-300 transition disabled:opacity-50"
              >
                −
              </button>


              <span className="text-xl font-extrabold min-w-[30px] text-center">
                {quantity}
              </span>


              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    current + 1
                  )
                }
                disabled={submitting}
                className="w-11 h-11 bg-[#7b1e1e] text-white rounded-full font-bold text-xl hover:bg-[#5e1515] transition disabled:opacity-50"
              >
                +
              </button>

            </div>


            {/* TOTAL */}

            <div className="mt-5 pt-5 border-t border-[#eadfce]">

              <div className="flex justify-between items-center">

                <span className="text-gray-600 font-semibold">
                  Total
                </span>

                <span className="text-2xl font-extrabold text-[#7b1e1e]">
                  ₹{total.toLocaleString("en-IN")}
                </span>

              </div>

            </div>

          </div>


          {/* CUSTOMER FORM */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* NAME */}

            <div>

              <label
                htmlFor="customer-name"
                className="block text-sm font-bold text-[#24120f] mb-2"
              >
                Customer Name
              </label>

              <input
                id="customer-name"
                required
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 p-3.5 rounded-xl outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    name: e.target.value,
                  })
                }
                disabled={submitting}
              />

            </div>


            {/* MOBILE */}

            <div>

              <label
                htmlFor="customer-mobile"
                className="block text-sm font-bold text-[#24120f] mb-2"
              >
                Mobile Number
              </label>

              <input
                id="customer-mobile"
                required
                type="tel"
                inputMode="numeric"
                placeholder="Enter your mobile number"
                className="w-full border border-gray-300 p-3.5 rounded-xl outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
                value={customer.mobile}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    mobile: e.target.value,
                  })
                }
                disabled={submitting}
              />

            </div>


            {/* ADDRESS */}

            <div>

              <label
                htmlFor="customer-address"
                className="block text-sm font-bold text-[#24120f] mb-2"
              >
                Full Address
              </label>

              <textarea
                id="customer-address"
                required
                placeholder="Enter your complete delivery address"
                className="w-full border border-gray-300 p-3.5 rounded-xl outline-none focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10 resize-none"
                rows={5}
                value={customer.address}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    address: e.target.value,
                  })
                }
                disabled={submitting}
              />

            </div>


            {/* WHATSAPP BUTTON */}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#25D366] text-white py-4 rounded-full font-extrabold text-lg hover:bg-[#1da851] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {submitting
                ? "Opening WhatsApp..."
                : "Continue on WhatsApp"}

            </button>

          </form>


          {/* INFORMATION */}

          <div className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-4">

            <p className="text-sm text-green-800">

              📱 Your order details will be prepared in WhatsApp.
              After WhatsApp opens, review the message and tap
              <strong> Send </strong>
              to place your order.

            </p>

          </div>

        </div>

      </div>

    </main>
  );
}


/*
 * =====================================================
 * ORDER PAGE
 * =====================================================
 *
 * Suspense is required because this page uses
 * useSearchParams().
 */

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-[#fff8e8] px-5">

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

            <div className="text-4xl">
              🛒
            </div>

            <p className="mt-4 text-gray-500 font-semibold">
              Loading order...
            </p>

          </div>

        </main>
      }
    >
      <OrderForm />
    </Suspense>
  );
}