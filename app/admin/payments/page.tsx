"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Order = {
  id: string;
  total: number;
  paymentStatus?: string;
  createdAt?: string;
  customer?: {
    name?: string;
    phone?: string;
  };
};

export default function PaymentsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const response = await fetch("/api/orders", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        const data = await response.json();

        setOrders(data.orders || []);
      } catch (error) {
        console.error("Payment page error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "paid"
  );

  const pendingOrders = orders.filter(
    (order) => order.paymentStatus !== "paid"
  );

  const paidAmount = paidOrders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const pendingAmount = pendingOrders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* HEADER */}

      <header className="bg-[#24120f] text-white">

        <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

          <div>
            <Link
              href="/admin"
              className="text-xl font-bold"
            >
              Morya Admin
            </Link>

            <p className="text-sm text-white/50">
              Payment Management
            </p>
          </div>

          <Link
            href="/"
            className="text-sm font-semibold"
          >
            View Website →
          </Link>

        </div>

      </header>


      {/* PAGE */}

      <section className="max-w-7xl mx-auto px-5 py-10">

        <h1 className="text-4xl font-extrabold text-[#7b1e1e]">
          Payments
        </h1>

        <p className="mt-2 text-gray-500">
          Manage and monitor customer payments.
        </p>


        {/* SUMMARY */}

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <p className="text-gray-500">
              Total Orders
            </p>

            <p className="text-3xl font-bold mt-2">
              {orders.length}
            </p>

          </div>


          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <p className="text-gray-500">
              Paid Amount
            </p>

            <p className="text-3xl font-bold text-green-600 mt-2">
              ₹{paidAmount}
            </p>

          </div>


          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <p className="text-gray-500">
              Pending Amount
            </p>

            <p className="text-3xl font-bold text-orange-500 mt-2">
              ₹{pendingAmount}
            </p>

          </div>

        </div>


        {/* PAYMENTS */}

        <div className="bg-white rounded-2xl shadow-sm mt-8 overflow-hidden">

          <div className="p-6 border-b">

            <h2 className="text-xl font-bold text-[#7b1e1e]">
              Payment Transactions
            </h2>

          </div>


          {loading ? (

            <div className="p-10 text-center text-gray-500">
              Loading payments...
            </div>

          ) : orders.length === 0 ? (

            <div className="p-10 text-center">

              <div className="text-5xl">
                💳
              </div>

              <h3 className="mt-4 text-xl font-bold">
                No Payments Yet
              </h3>

              <p className="mt-2 text-gray-500">
                Payments will appear here when customers place orders.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="text-left px-6 py-4">
                      Order ID
                    </th>

                    <th className="text-left px-6 py-4">
                      Customer
                    </th>

                    <th className="text-left px-6 py-4">
                      Amount
                    </th>

                    <th className="text-left px-6 py-4">
                      Status
                    </th>

                    <th className="text-left px-6 py-4">
                      Date
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {orders.map((order) => (

                    <tr
                      key={order.id}
                      className="border-t"
                    >

                      <td className="px-6 py-4 font-bold text-[#7b1e1e]">
                        {order.id}
                      </td>

                      <td className="px-6 py-4">

                        <p className="font-semibold">
                          {order.customer?.name || "Unknown"}
                        </p>

                        <p className="text-sm text-gray-500">
                          {order.customer?.phone || ""}
                        </p>

                      </td>

                      <td className="px-6 py-4 font-bold">
                        ₹{order.total}
                      </td>

                      <td className="px-6 py-4">

                        {order.paymentStatus === "paid" ? (

                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                            PAID
                          </span>

                        ) : (

                          <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
                            PENDING
                          </span>

                        )}

                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500">

                        {order.createdAt
                          ? new Date(
                              order.createdAt
                            ).toLocaleDateString()
                          : "-"}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}