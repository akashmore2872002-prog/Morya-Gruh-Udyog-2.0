"use client";

import { useEffect, useState } from "react";

interface Customer {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface OrderItem {
  id?: string | number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  paymentStatus: "pending" | "paid";
  orderStatus:
    | "new"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  createdAt: string;
}

const statusOptions = [
  {
    value: "new",
    label: "🆕 New",
  },
  {
    value: "processing",
    label: "⚙️ Processing",
  },
  {
    value: "shipped",
    label: "🚚 Shipped",
  },
  {
    value: "delivered",
    label: "✅ Delivered",
  },
  {
    value: "cancelled",
    label: "❌ Cancelled",
  },
] as const;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] =
    useState<Order | null>(null);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setError("");

      const response = await fetch(
        "/api/orders",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Unable to load orders"
        );
      }

      const ordersData: Order[] =
        Array.isArray(data)
          ? data
          : Array.isArray(data?.orders)
          ? data.orders
          : [];

      const reversed = [
        ...ordersData,
      ].reverse();

      setOrders(reversed);

      setSelected(
        (currentSelected) => {
          if (currentSelected) {
            const updatedOrder =
              reversed.find(
                (order) =>
                  order.id ===
                  currentSelected.id
              );

            return (
              updatedOrder ||
              currentSelected
            );
          }

          return reversed.length > 0
            ? reversed[0]
            : null;
        }
      );
    } catch (error) {
      console.error(
        "Unable to load orders:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateOrderStatus = async (
    id: string,
    status: Order["orderStatus"]
  ) => {
    try {
      setUpdating(true);

      const response = await fetch(
        "/api/orders/status",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id,
            orderStatus: status,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Unable to update order status"
        );
      }

      if (data?.order) {
        setSelected(data.order);
      }

      await loadOrders();
    } catch (error) {
      console.error(
        "Status update error:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Unable to update order status"
      );
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (
    date: string
  ) => {
    try {
      return new Date(
        date
      ).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return date;
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center">

        <div className="text-center">

          <div className="text-6xl animate-pulse">
            📦
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
            Loading Orders...
          </h1>

          <p className="mt-2 text-gray-500">
            Please wait.
          </p>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* HEADER */}

      <header className="bg-[#24120f] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <div>

            <p className="text-xl font-extrabold">
              Morya Gruh Udyog
            </p>

            <p className="text-sm text-white/50">
              Admin Dashboard
            </p>

          </div>

          <a
            href="/admin"
            className="text-sm text-white/70 hover:text-white transition"
          >
            ← Dashboard
          </a>

        </div>

      </header>


      {/* MAIN */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>

            <p className="text-sm uppercase tracking-wider text-[#d4a017] font-bold">
              Store Management
            </p>

            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Orders
            </h1>

            <p className="mt-2 text-gray-500">
              View and manage customer orders.
            </p>

          </div>

          <button
            type="button"
            onClick={loadOrders}
            className="bg-[#7b1e1e] text-white px-5 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            ↻ Refresh
          </button>

        </div>


        {/* ERROR */}

        {error && (

          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">

            <p className="font-bold">
              Unable to load orders
            </p>

            <p className="text-sm mt-1">
              {error}
            </p>

            <button
              type="button"
              onClick={loadOrders}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700"
            >
              Try Again
            </button>

          </div>

        )}


        {/* STATS */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">
              Total Orders
            </p>

            <p className="mt-2 text-3xl font-extrabold text-[#7b1e1e]">
              {orders.length}
            </p>
          </div>


          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">
              New Orders
            </p>

            <p className="mt-2 text-3xl font-extrabold text-blue-600">
              {orders.filter(
                (order) =>
                  order.orderStatus ===
                  "new"
              ).length}
            </p>
          </div>


          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">
              Pending Payment
            </p>

            <p className="mt-2 text-3xl font-extrabold text-orange-500">
              {orders.filter(
                (order) =>
                  order.paymentStatus ===
                  "pending"
              ).length}
            </p>
          </div>


          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">
              Paid Orders
            </p>

            <p className="mt-2 text-3xl font-extrabold text-green-600">
              {orders.filter(
                (order) =>
                  order.paymentStatus ===
                  "paid"
              ).length}
            </p>
          </div>

        </div>


        {/* NO ORDERS */}

        {orders.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">

            <div className="text-6xl">
              📦
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
              No Orders Yet
            </h2>

            <p className="mt-3 text-gray-500">
              Customer orders will appear here once they place an order.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-6">

            {/* ORDER LIST */}

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

              <div className="p-5 border-b flex items-center justify-between">

                <h2 className="text-xl font-extrabold text-[#7b1e1e]">
                  All Orders
                </h2>

                <button
                  type="button"
                  onClick={loadOrders}
                  className="text-sm font-bold text-[#7b1e1e] hover:text-[#d4a017]"
                >
                  ↻ Refresh
                </button>

              </div>


              <div className="max-h-[700px] overflow-y-auto">

                {orders.map(
                  (order) => (

                    <button
                      key={order.id}
                      type="button"
                      onClick={() =>
                        setSelected(
                          order
                        )
                      }
                      className={`w-full text-left p-5 border-b hover:bg-[#fff8e8] transition ${
                        selected?.id ===
                        order.id
                          ? "bg-[#fff8e8] border-l-4 border-l-[#7b1e1e]"
                          : ""
                      }`}
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div>

                          <p className="font-bold text-[#7b1e1e]">
                            {order.id}
                          </p>

                          <p className="mt-1 text-sm font-semibold text-gray-800">
                            {order.customer
                              ?.name ||
                              "Customer"}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {order.customer
                              ?.city ||
                              ""}
                          </p>

                        </div>


                        <div className="text-right">

                          <p className="font-bold">
                            ₹
                            {Number(
                              order.total ||
                                0
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </p>

                          <span
                            className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                              order.paymentStatus ===
                              "paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {order.paymentStatus ===
                            "paid"
                              ? "Paid"
                              : "Pending"}
                          </span>

                        </div>

                      </div>

                    </button>

                  )
                )}

              </div>

            </div>


            {/* DETAILS */}

            <div className="lg:col-span-2">

              {selected ? (

                <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

                  {/* ORDER HEADER */}

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                    <div>

                      <p className="text-sm text-gray-500">
                        Order ID
                      </p>

                      <h2 className="mt-1 text-2xl font-extrabold text-[#7b1e1e]">
                        {selected.id}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        {formatDate(
                          selected.createdAt
                        )}
                      </p>

                    </div>


                    <span
                      className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                        selected.paymentStatus ===
                        "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {selected.paymentStatus ===
                      "paid"
                        ? "✓ Paid"
                        : "Payment Pending"}
                    </span>

                  </div>


                  {/* CUSTOMER */}

                  <div className="mt-8">

                    <h3 className="text-lg font-extrabold text-[#7b1e1e]">
                      Customer Details
                    </h3>

                    <div className="mt-4 bg-gray-50 rounded-xl p-5 grid sm:grid-cols-2 gap-4">

                      <div>
                        <p className="text-xs text-gray-400">
                          Name
                        </p>

                        <p className="font-semibold">
                          {selected.customer
                            ?.name ||
                            "-"}
                        </p>
                      </div>


                      <div>
                        <p className="text-xs text-gray-400">
                          Phone
                        </p>

                        <p className="font-semibold">
                          {selected.customer
                            ?.phone ||
                            "-"}
                        </p>
                      </div>


                      <div className="sm:col-span-2">

                        <p className="text-xs text-gray-400">
                          Address
                        </p>

                        <p className="font-semibold">
                          {selected.customer
                            ?.address ||
                            "-"}
                        </p>

                        <p className="text-sm text-gray-500">
                          {selected.customer
                            ?.city ||
                            ""}

                          {selected.customer
                            ?.city &&
                          selected.customer
                            ?.state
                            ? ", "
                            : ""}

                          {selected.customer
                            ?.state ||
                            ""}

                          {selected.customer
                            ?.pincode
                            ? ` - ${selected.customer.pincode}`
                            : ""}
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* PRODUCTS */}

                  <div className="mt-8">

                    <h3 className="text-lg font-extrabold text-[#7b1e1e]">
                      Products
                    </h3>

                    <div className="mt-4 border rounded-xl overflow-hidden">

                      {selected.items?.map(
                        (
                          item,
                          index
                        ) => (

                          <div
                            key={
                              item.id ??
                              `${item.name}-${index}`
                            }
                            className="flex items-center justify-between gap-4 p-4 border-b last:border-b-0"
                          >

                            <div>

                              <p className="font-bold">
                                {item.name}
                              </p>

                              <p className="text-sm text-gray-500">
                                ₹
                                {item.price} ×{" "}
                                {
                                  item.quantity
                                }
                              </p>

                            </div>

                            <p className="font-bold text-[#7b1e1e]">
                              ₹
                              {Number(
                                item.price
                              ) *
                                Number(
                                  item.quantity
                                )}
                            </p>

                          </div>

                        )
                      )}

                    </div>

                  </div>


                  {/* TOTAL */}

                  <div className="mt-6 flex justify-between border-t pt-5 text-xl font-extrabold text-[#7b1e1e]">

                    <span>
                      Order Total
                    </span>

                    <span>
                      ₹
                      {Number(
                        selected.total ||
                          0
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </span>

                  </div>


                  {/* ORDER STATUS */}

                  <div className="mt-8">

                    <h3 className="text-lg font-extrabold text-[#7b1e1e]">
                      Order Status
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Update the customer's order progress.
                    </p>


                    <div className="mt-5 flex flex-wrap gap-3">

                      {statusOptions.map(
                        (
                          status
                        ) => (

                          <button
                            key={
                              status.value
                            }
                            type="button"
                            disabled={
                              updating
                            }
                            onClick={() =>
                              updateOrderStatus(
                                selected.id,
                                status.value
                              )
                            }
                            className={`px-5 py-3 rounded-full text-sm font-bold transition disabled:opacity-50 disabled:cursor-not-allowed ${
                              selected.orderStatus ===
                              status.value
                                ? "bg-[#7b1e1e] text-white"
                                : "bg-gray-100 text-gray-600 hover:bg-[#fff8e8] hover:text-[#7b1e1e]"
                            }`}
                          >
                            {
                              status.label
                            }
                          </button>

                        )
                      )}

                    </div>


                    {updating && (

                      <p className="mt-3 text-sm text-gray-500">
                        Updating order status...
                      </p>

                    )}

                  </div>


                  {/* PAYMENT */}

                  <div className="mt-8 border-t pt-6">

                    <h3 className="text-lg font-extrabold text-[#7b1e1e]">
                      Payment
                    </h3>

                    <div className="mt-4 flex items-center justify-between bg-gray-50 rounded-xl p-4">

                      <span className="text-gray-600">
                        Payment Status
                      </span>

                      <span
                        className={`font-bold ${
                          selected.paymentStatus ===
                          "paid"
                            ? "text-green-600"
                            : "text-orange-500"
                        }`}
                      >
                        {selected.paymentStatus ===
                        "paid"
                          ? "✓ Paid"
                          : "Pending"}
                      </span>

                    </div>

                  </div>

                </div>

              ) : (

                <div className="bg-white rounded-2xl shadow-sm p-12 text-center">

                  <div className="text-5xl">
                    👈
                  </div>

                  <p className="mt-4 text-gray-500">
                    Select an order to view details.
                  </p>

                </div>

              )}

            </div>

          </div>

        )}

      </section>

    </main>
  );
}