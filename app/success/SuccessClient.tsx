"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

interface Order {
  id: string;
  paymentStatus: string;
  orderStatus: string;
  total: number;
}

export default function SuccessPage() {
  const searchParams = useSearchParams();

  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("Order ID is missing.");
      setLoading(false);
      return;
    }

    const loadOrder = async () => {
      try {
        const response = await fetch(
          `/api/orders?orderId=${encodeURIComponent(orderId)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || "Unable to load order."
          );
        }

        setOrder(data.order);
      } catch (error) {
        console.error("Load order error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load order."
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md w-full">
          <div className="text-5xl">⏳</div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Checking Your Order
          </h1>

          <p className="mt-3 text-gray-500">
            Please wait while we verify your payment.
          </p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md w-full">
          <div className="text-5xl">⚠️</div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Order Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            {error || "We could not find this order."}
          </p>

          <Link
            href="/"
            className="inline-block mt-7 bg-[#7b1e1e] text-white px-7 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  /*
   * IMPORTANT:
   *
   * The customer is considered to have a confirmed
   * order ONLY when the server says paymentStatus = paid.
   */

  const isPaid =
    order.paymentStatus === "paid";

  if (!isPaid) {
    return (
      <main className="min-h-screen bg-[#f7f5f1]">

        <header className="bg-[#24120f] text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5">

            <Link
              href="/"
              className="text-xl font-extrabold"
            >
              Morya Gruh Udyog
            </Link>

            <p className="text-sm text-white/50 mt-1">
              Payment Pending
            </p>

          </div>
        </header>

        <section className="max-w-2xl mx-auto px-5 py-12">

          <div className="bg-white rounded-3xl shadow-lg p-7 sm:p-10 text-center">

            <div className="mx-auto w-24 h-24 rounded-full bg-yellow-100 flex items-center justify-center">
              <span className="text-5xl">
                ⏳
              </span>
            </div>

            <h1 className="mt-7 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Payment Pending
            </h1>

            <p className="mt-3 text-gray-500">
              Your order has been created, but payment
              has not been successfully verified yet.
            </p>

            <div className="mt-8 bg-[#fff8e8] rounded-2xl p-5">

              <p className="text-sm text-gray-500">
                Order ID
              </p>

              <p className="mt-2 text-xl font-extrabold text-[#7b1e1e] break-all">
                {order.id}
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Payment Status
              </p>

              <p className="mt-1 font-extrabold text-yellow-600">
                {order.paymentStatus}
              </p>

            </div>

            <Link
              href={`/payment?orderId=${encodeURIComponent(
                order.id
              )}&amount=${order.total}`}
              className="block mt-8 bg-[#7b1e1e] text-white py-4 rounded-full font-extrabold hover:bg-[#5e1515] transition"
            >
              Complete Payment
            </Link>

            <Link
              href="/"
              className="block mt-4 text-[#7b1e1e] font-bold"
            >
              Back to Home
            </Link>

          </div>

        </section>

      </main>
    );
  }

  /*
   * Only paid orders reach this section.
   */

  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      <header className="bg-[#24120f] text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5">

          <Link
            href="/"
            className="text-xl font-extrabold"
          >
            Morya Gruh Udyog
          </Link>

          <p className="text-sm text-white/50 mt-1">
            Order Confirmation
          </p>

        </div>
      </header>

      <section className="max-w-2xl mx-auto px-5 py-12">

        <div className="bg-white rounded-3xl shadow-lg p-7 sm:p-10 text-center">

          <div className="mx-auto w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">

            <span className="text-5xl text-green-600">
              ✓
            </span>

          </div>

          <h1 className="mt-7 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
            Order Confirmed!
          </h1>

          <p className="mt-3 text-gray-500">
            Your payment has been successfully verified.
          </p>

          <div className="mt-8 bg-[#fff8e8] rounded-2xl p-5">

            <p className="text-sm text-gray-500">
              Your Order ID
            </p>

            <p className="mt-2 text-xl font-extrabold text-[#7b1e1e] break-all">
              {order.id}
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Amount Paid
            </p>

            <p className="mt-1 text-xl font-extrabold">
              ₹{order.total}
            </p>

          </div>

          <div className="mt-7 grid sm:grid-cols-3 gap-3">

            <div className="rounded-2xl bg-gray-50 p-4">

              <div className="text-2xl">
                📦
              </div>

              <p className="mt-2 text-sm font-bold">
                Order
              </p>

              <p className="text-xs text-green-600 mt-1">
                Confirmed
              </p>

            </div>

            <div className="rounded-2xl bg-gray-50 p-4">

              <div className="text-2xl">
                💳
              </div>

              <p className="mt-2 text-sm font-bold">
                Payment
              </p>

              <p className="text-xs text-green-600 mt-1">
                Paid
              </p>

            </div>

            <div className="rounded-2xl bg-gray-50 p-4">

              <div className="text-2xl">
                🚚
              </div>

              <p className="mt-2 text-sm font-bold">
                Delivery
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Processing
              </p>

            </div>

          </div>

          <div className="mt-8 text-left bg-[#f7f5f1] rounded-2xl p-5">

            <h2 className="font-extrabold text-[#7b1e1e]">
              What happens next?
            </h2>

            <div className="mt-4 space-y-3 text-sm text-gray-600">

              <p>
                ✓ Your payment has been verified.
              </p>

              <p>
                ✓ Your order has been confirmed.
              </p>

              <p>
                ✓ Our team will prepare your fresh homemade products.
              </p>

              <p>
                ✓ Your order will be prepared for delivery.
              </p>

            </div>

          </div>

          <Link
            href="/#products"
            className="block mt-8 bg-[#7b1e1e] text-white py-4 rounded-full font-extrabold hover:bg-[#5e1515] transition"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="block mt-4 text-[#7b1e1e] font-bold hover:text-[#d4a017] transition"
          >
            ← Back to Home
          </Link>

          <p className="mt-7 text-xs text-gray-400">
            Need help with your order? Contact Morya Gruh Udyog.
          </p>

        </div>

      </section>

    </main>
  );
}