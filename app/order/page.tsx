"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function OrderForm() {
  const searchParams = useSearchParams();

  const productName =
    searchParams.get("product") ||
    "Bhajani Chakli";

  const price =
    Number(
      searchParams.get("price")
    ) || 450;

  const initialQuantity =
    Number(
      searchParams.get("quantity")
    ) || 1;

  const [quantity, setQuantity] =
    useState(
      Math.max(1, initialQuantity)
    );

  const [customer, setCustomer] =
    useState({
      name: "",
      mobile: "",
      address: "",
    });

  const [submitting, setSubmitting] =
    useState(false);

  const total =
    price * quantity;

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (submitting) {
      return;
    }

    setSubmitting(true);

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

    const whatsappNumber =
      "918830042236";

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    window.location.href =
      whatsappUrl;
  };

  return (
    <main className="min-h-screen bg-[#fff8e8] px-4 py-8 sm:px-5 sm:py-10">

      <div className="mx-auto w-full max-w-xl">

        {/* ORDER CARD */}

        <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-lg sm:rounded-3xl sm:p-8">

          {/* HEADER */}

          <div className="text-center">

            <h1 className="text-2xl font-extrabold leading-tight text-[#7b1e1e] sm:text-3xl">
              Place Your Order
            </h1>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
              Enter your details to continue your order on WhatsApp.
            </p>

          </div>

          {/* PRODUCT */}

          <div className="mt-7 rounded-2xl bg-[#fff8e8] p-4 sm:mt-8 sm:p-5">

            <h2 className="break-words text-lg font-extrabold leading-tight text-[#24120f] sm:text-xl">
              {productName}
            </h2>

            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Price: ₹
              {price.toLocaleString(
                "en-IN"
              )}
            </p>

            {/* QUANTITY */}

            <div className="mt-5 flex items-center justify-between sm:justify-start sm:gap-5">

              <span className="text-sm font-semibold text-gray-600">
                Quantity
              </span>

              <div className="flex items-center overflow-hidden rounded-full border border-[#eadfce] bg-white">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(
                      (current) =>
                        Math.max(
                          1,
                          current - 1
                        )
                    )
                  }
                  disabled={submitting}
                  className="flex h-10 w-10 items-center justify-center text-lg font-bold text-[#7b1e1e] hover:bg-[#fff8e8] disabled:opacity-50 sm:h-11 sm:w-11"
                >
                  −
                </button>

                <span className="flex h-10 min-w-10 items-center justify-center text-base font-extrabold sm:h-11 sm:min-w-11">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(
                      (current) =>
                        current + 1
                    )
                  }
                  disabled={submitting}
                  className="flex h-10 w-10 items-center justify-center bg-[#7b1e1e] text-lg font-bold text-white hover:bg-[#5e1515] disabled:opacity-50 sm:h-11 sm:w-11"
                >
                  +
                </button>

              </div>

            </div>

            {/* TOTAL */}

            <div className="mt-5 flex items-center justify-between border-t border-[#eadfce] pt-4">

              <span className="text-sm font-semibold text-gray-600 sm:text-base">
                Total
              </span>

              <span className="text-xl font-extrabold text-[#7b1e1e] sm:text-2xl">
                ₹
                {total.toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>

          </div>

          {/* CUSTOMER FORM */}

          <form
            onSubmit={handleSubmit}
            className="mt-7 space-y-5 sm:mt-8"
          >

            {/* NAME */}

            <div>

              <label
                htmlFor="customer-name"
                className="mb-2 block text-sm font-bold text-[#24120f]"
              >
                Customer Name
              </label>

              <input
                id="customer-name"
                required
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    name: e.target.value,
                  })
                }
                disabled={submitting}
                className="w-full rounded-xl border border-gray-300 p-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              />

            </div>

            {/* MOBILE */}

            <div>

              <label
                htmlFor="customer-mobile"
                className="mb-2 block text-sm font-bold text-[#24120f]"
              >
                Mobile Number
              </label>

              <input
                id="customer-mobile"
                required
                type="tel"
                inputMode="numeric"
                placeholder="Enter your mobile number"
                autoComplete="tel"
                value={customer.mobile}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    mobile: e.target.value,
                  })
                }
                disabled={submitting}
                className="w-full rounded-xl border border-gray-300 p-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              />

            </div>

            {/* ADDRESS */}

            <div>

              <label
                htmlFor="customer-address"
                className="mb-2 block text-sm font-bold text-[#24120f]"
              >
                Full Address
              </label>

              <textarea
                id="customer-address"
                required
                placeholder="Enter your complete delivery address"
                autoComplete="street-address"
                rows={5}
                value={customer.address}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    address: e.target.value,
                  })
                }
                disabled={submitting}
                className="w-full resize-none rounded-xl border border-gray-300 p-3.5 text-base outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              />

            </div>

            {/* WHATSAPP */}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#25D366] px-5 py-3.5 text-base font-extrabold text-white shadow-sm transition hover:bg-[#1da851] disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-lg"
            >
              {submitting
                ? "Opening WhatsApp..."
                : "Continue on WhatsApp"}
            </button>

          </form>

          {/* INFO */}

          <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-3.5 text-center">

            <p className="text-xs leading-5 text-green-800 sm:text-sm sm:leading-6">
              📱 Your order details will be prepared in WhatsApp. Review the message and tap Send to place your order.
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}

/* =====================================================
   ORDER PAGE
===================================================== */

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fff8e8] px-4">

          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-lg sm:rounded-3xl sm:p-8">

            <div className="text-4xl">
              🛒
            </div>

            <p className="mt-4 text-sm font-semibold text-gray-500">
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