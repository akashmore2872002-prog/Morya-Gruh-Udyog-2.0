"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Order = {
  id: string;
  total: number;
  customer?: {
    name?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
};

type Customer = {
  name: string;
  phone: string;
  city: string;
  state: string;
  orders: number;
  totalSpent: number;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/orders", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "Failed to load customers"
        );
      }

      // /api/orders returns the orders array directly
      const orders: Order[] = Array.isArray(data)
        ? data
        : [];

      const customerMap = new Map<string, Customer>();

      orders.forEach((order) => {
        const customer = order.customer;

        if (!customer) return;

        const phone =
          customer.phone?.trim() || "Unknown";

        if (!customerMap.has(phone)) {
          customerMap.set(phone, {
            name:
              customer.name?.trim() || "Unknown",
            phone,
            city: customer.city || "",
            state: customer.state || "",
            orders: 0,
            totalSpent: 0,
          });
        }

        const existing = customerMap.get(phone)!;

        existing.orders += 1;
        existing.totalSpent += Number(
          order.total || 0
        );
      });

      setCustomers(
        Array.from(customerMap.values())
      );
    } catch (error) {
      console.error(
        "Customer loading error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load customers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const totalCustomers = customers.length;

  const totalOrders = customers.reduce(
    (sum, customer) =>
      sum + customer.orders,
    0
  );

  const totalRevenue = customers.reduce(
    (sum, customer) =>
      sum + customer.totalSpent,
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
              className="text-xl font-extrabold"
            >
              Morya Admin
            </Link>

            <p className="text-sm text-white/50 mt-1">
              Customer Management
            </p>

          </div>

          <Link
            href="/"
            className="text-sm font-bold text-white/80 hover:text-white"
          >
            View Website →
          </Link>

        </div>

      </header>


      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-5 py-10">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Customers
            </h1>

            <p className="mt-2 text-gray-500">
              View customers and their order history.
            </p>

          </div>

          <button
            type="button"
            onClick={loadCustomers}
            disabled={loading}
            className="bg-[#7b1e1e] text-white px-5 py-3 rounded-full font-bold hover:bg-[#5e1515] transition disabled:opacity-50"
          >
            ↻ Refresh
          </button>

        </div>


        {/* ERROR */}

        {error && (

          <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-5 text-red-700">

            <p className="font-bold">
              Unable to load customers
            </p>

            <p className="mt-1 text-sm">
              {error}
            </p>

            <button
              type="button"
              onClick={loadCustomers}
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700"
            >
              Try Again
            </button>

          </div>

        )}


        {/* SUMMARY */}

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <div className="bg-white rounded-3xl p-6 shadow-sm">

            <p className="text-sm text-gray-500">
              Total Customers
            </p>

            <p className="mt-2 text-3xl font-extrabold text-[#7b1e1e]">
              {totalCustomers}
            </p>

          </div>


          <div className="bg-white rounded-3xl p-6 shadow-sm">

            <p className="text-sm text-gray-500">
              Total Orders
            </p>

            <p className="mt-2 text-3xl font-extrabold">
              {totalOrders}
            </p>

          </div>


          <div className="bg-white rounded-3xl p-6 shadow-sm">

            <p className="text-sm text-gray-500">
              Customer Revenue
            </p>

            <p className="mt-2 text-3xl font-extrabold text-green-600">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </p>

          </div>

        </div>


        {/* CUSTOMER LIST */}

        <div className="mt-8 bg-white rounded-3xl shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b">

            <h2 className="text-xl font-extrabold text-[#7b1e1e]">
              Customer List
            </h2>

          </div>


          {loading ? (

            <div className="p-10 text-center text-gray-500">
              <div className="text-4xl animate-pulse">
                👥
              </div>

              <p className="mt-3">
                Loading customers...
              </p>
            </div>

          ) : customers.length === 0 ? (

            <div className="p-10 text-center">

              <div className="text-5xl">
                👥
              </div>

              <h3 className="mt-4 text-xl font-extrabold">
                No Customers Yet
              </h3>

              <p className="mt-2 text-gray-500">
                Customers will appear here after they place orders.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="px-6 py-4 text-sm font-bold text-gray-600">
                      Customer
                    </th>

                    <th className="px-6 py-4 text-sm font-bold text-gray-600">
                      Phone
                    </th>

                    <th className="px-6 py-4 text-sm font-bold text-gray-600">
                      Location
                    </th>

                    <th className="px-6 py-4 text-sm font-bold text-gray-600">
                      Orders
                    </th>

                    <th className="px-6 py-4 text-sm font-bold text-gray-600">
                      Total Spent
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {customers.map((customer) => (

                    <tr
                      key={customer.phone}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="px-6 py-5">

                        <p className="font-bold text-gray-800">
                          {customer.name}
                        </p>

                      </td>


                      <td className="px-6 py-5 text-gray-600">
                        {customer.phone}
                      </td>


                      <td className="px-6 py-5 text-gray-600">

                        {customer.city
                          ? `${customer.city}${
                              customer.state
                                ? `, ${customer.state}`
                                : ""
                            }`
                          : "—"}

                      </td>


                      <td className="px-6 py-5">

                        <span className="px-3 py-1 rounded-full bg-[#fff8e8] text-[#7b1e1e] text-sm font-bold">
                          {customer.orders}
                        </span>

                      </td>


                      <td className="px-6 py-5 font-extrabold text-green-600">
                        ₹
                        {customer.totalSpent.toLocaleString(
                          "en-IN"
                        )}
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