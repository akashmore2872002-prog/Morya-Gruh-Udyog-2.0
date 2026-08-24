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

  const total = price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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

    const whatsappNumber = "918830042236";

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    window.location.href = whatsappUrl;
  };

  return (
    <div className="min-h-screen bg-[#fff8e8] py-10 px-5">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-[#7b1e1e] text-center">
          Place Your Order
        </h1>

        <div className="mt-8">

          <h2 className="text-xl font-bold">
            {productName}
          </h2>

          <p className="text-gray-600">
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
              className="bg-gray-200 px-4 py-2 rounded font-bold"
            >
              −
            </button>

            <span className="text-xl font-bold">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                setQuantity((current) => current + 1)
              }
              className="bg-[#7b1e1e] text-white px-4 py-2 rounded font-bold"
            >
              +
            </button>

          </div>

          <p className="text-xl font-bold mt-5">
            Total: ₹{total}
          </p>

        </div>

        {/* CUSTOMER FORM */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >

          <input
            required
            placeholder="Customer Name"
            className="w-full border p-3 rounded"
            value={customer.name}
            onChange={(e) =>
              setCustomer({
                ...customer,
                name: e.target.value,
              })
            }
          />

          <input
            required
            placeholder="Mobile Number"
            type="tel"
            className="w-full border p-3 rounded"
            value={customer.mobile}
            onChange={(e) =>
              setCustomer({
                ...customer,
                mobile: e.target.value,
              })
            }
          />

          <textarea
            required
            placeholder="Full Address"
            className="w-full border p-3 rounded"
            rows={4}
            value={customer.address}
            onChange={(e) =>
              setCustomer({
                ...customer,
                address: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="w-full bg-[#25D366] text-white py-3 rounded-full font-bold hover:bg-[#1da851] transition"
          >
            Continue on WhatsApp
          </button>

        </form>

      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fff8e8]">
          <p className="text-gray-500">
            Loading order...
          </p>
        </div>
      }
    >
      <OrderForm />
    </Suspense>
  );
}