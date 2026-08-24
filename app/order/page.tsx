"use client";

import { Suspense, useState, type FormEvent } from "react";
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

  const total = price * quantity;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clean mobile number
    const mobileNumber = customer.mobile.replace(/\D/g, "");

    if (mobileNumber.length < 10) {
      alert("Please enter a valid mobile number.");
      return;
    }

    const message = `Hello Morya Gruh Udyog 🙏

I would like to place an order.

Order Details:
Product: ${productName}
Price: ₹${price}
Quantity: ${quantity}
Total: ₹${total}

Customer Details:
Name: ${customer.name}
Mobile: ${customer.mobile}
Address: ${customer.address}

Please confirm my order and payment details.

Thank you!`;

    // IMPORTANT:
    // WhatsApp number must contain country code
    // without +, spaces or hyphens.
    const whatsappNumber = "918830042236";

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    window.location.href = whatsappUrl;
  };

  return (
    <main className="min-h-screen bg-[#fff8e8] py-10 px-5">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* HEADER */}

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-[#d4a017]">
            Morya Gruh Udyog
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#7b1e1e]">
            Place Your Order
          </h1>

          <p className="mt-2 text-gray-500">
            Enter your details and continue on WhatsApp.
          </p>

        </div>


        {/* PRODUCT */}

        <div className="mt-8 rounded-2xl bg-[#fff8e8] border border-[#f1dfb2] p-5">

          <h2 className="text-xl font-bold text-[#7b1e1e]">
            {productName}
          </h2>

          <p className="mt-2 text-gray-600">
            Price: ₹{price}
          </p>


          {/* QUANTITY */}

          <div className="mt-5 flex items-center gap-5">

            <button
              type="button"
              onClick={() =>
                setQuantity((current) =>
                  Math.max(1, current - 1)
                )
              }
              className="h-10 w-10 rounded-full bg-gray-200 text-xl font-bold hover:bg-gray-300 transition"
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span className="min-w-[30px] text-center text-xl font-bold">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                setQuantity((current) => current + 1)
              }
              className="h-10 w-10 rounded-full bg-[#7b1e1e] text-xl font-bold text-white hover:bg-[#5e1515] transition"
              aria-label="Increase quantity"
            >
              +
            </button>

          </div>


          {/* TOTAL */}

          <div className="mt-5 border-t border-[#ead9b0] pt-4">

            <div className="flex items-center justify-between">

              <span className="font-semibold text-gray-600">
                Total
              </span>

              <span className="text-2xl font-extrabold text-[#7b1e1e]">
                ₹{total}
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
              className="mb-2 block text-sm font-bold text-gray-700"
            >
              Customer Name
            </label>

            <input
              id="customer-name"
              required
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              value={customer.name}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  name: e.target.value,
                })
              }
            />

          </div>


          {/* MOBILE */}

          <div>

            <label
              htmlFor="customer-mobile"
              className="mb-2 block text-sm font-bold text-gray-700"
            >
              Mobile Number
            </label>

            <input
              id="customer-mobile"
              required
              type="tel"
              inputMode="numeric"
              placeholder="Enter your mobile number"
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              value={customer.mobile}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  mobile: e.target.value,
                })
              }
            />

          </div>


          {/* ADDRESS */}

          <div>

            <label
              htmlFor="customer-address"
              className="mb-2 block text-sm font-bold text-gray-700"
            >
              Delivery Address
            </label>

            <textarea
              id="customer-address"
              required
              placeholder="Enter your complete delivery address"
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-[#7b1e1e] focus:ring-2 focus:ring-[#7b1e1e]/10"
              rows={4}
              value={customer.address}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  address: e.target.value,
                })
              }
            />

          </div>


          {/* WHATSAPP BUTTON */}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-4 text-lg font-extrabold text-white shadow-md transition hover:scale-[1.02] hover:bg-[#1da851] hover:shadow-lg"
          >

            <span className="text-2xl">
              📱
            </span>

            Continue on WhatsApp

          </button>

        </form>


        {/* INFORMATION */}

        <div className="mt-6 rounded-xl bg-gray-50 p-4 text-center">

          <p className="text-sm font-semibold text-gray-700">
            📱 Order confirmation on WhatsApp
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Your order details will be sent directly to
            Morya Gruh Udyog for confirmation.
          </p>

        </div>

      </div>

    </main>
  );
}


export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-[#fff8e8]">

          <div className="text-center">

            <div className="text-4xl">
              🛒
            </div>

            <p className="mt-3 text-gray-500">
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