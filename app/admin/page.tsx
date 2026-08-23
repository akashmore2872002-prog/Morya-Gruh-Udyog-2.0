"use client";

import Link from "next/link";
import Image from "next/image";

const adminSections = [
  {
    title: "Orders",
    description: "View and manage customer orders.",
    icon: "📦",
    href: "/admin/orders",
  },
  {
    title: "Products",
    description: "Manage products, prices and stock.",
    icon: "🛍️",
    href: "/admin/products",
  },
  {
    title: "Payments",
    description: "Monitor payment status and revenue.",
    icon: "💳",
    href: "/admin/payments",
  },
  {
    title: "Customers",
    description: "View customer information and orders.",
    icon: "👥",
    href: "/admin/customers",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* HEADER */}

      <header className="bg-[#24120f] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">

          {/* BRAND */}

          <div className="flex items-center gap-3">

            {/* CIRCULAR LOGO */}

            <Link href="/admin">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="मोरया गृहउद्योग"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>

            {/* BRAND NAME */}

            <div>
              <Link
                href="/admin"
                className="text-2xl font-extrabold"
              >
                मोरया गृहउद्योग
              </Link>

              <p className="text-sm text-white/50 mt-1">
                Morya Gruh Udyog Management
              </p>
            </div>

          </div>

          <Link
            href="/"
            className="text-sm font-bold text-white/80 hover:text-white transition"
          >
            View Website →
          </Link>

        </div>

      </header>


      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-[#d4a017]">
            Dashboard
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
            Welcome to Morya Admin
          </h1>

          <p className="mt-3 text-gray-500">
            Manage your products, orders, payments and customers
            from one place.
          </p>

        </div>


        {/* DASHBOARD CARDS */}

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {adminSections.map((section) => (

            <Link
              key={section.href}
              href={section.href}
              className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
            >

              <div className="w-14 h-14 rounded-2xl bg-[#fff8e8] flex items-center justify-center text-3xl">
                {section.icon}
              </div>

              <h2 className="mt-5 text-xl font-extrabold text-[#7b1e1e]">
                {section.title}
              </h2>

              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                {section.description}
              </p>

              <p className="mt-5 text-sm font-bold text-[#7b1e1e] group-hover:text-[#d4a017] transition">
                Open →
              </p>

            </Link>

          ))}

        </div>


        {/* QUICK INFO */}

        <div className="mt-10 bg-white rounded-3xl shadow-sm p-6 sm:p-8">

          <h2 className="text-xl font-extrabold text-[#7b1e1e]">
            Quick Actions
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">

            <Link
              href="/admin/orders"
              className="bg-[#7b1e1e] text-white px-6 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
            >
              View Orders
            </Link>

            <Link
              href="/admin/products"
              className="border-2 border-[#7b1e1e] text-[#7b1e1e] px-6 py-3 rounded-full font-bold hover:bg-[#fff8e8] transition"
            >
              Manage Products
            </Link>

            <Link
              href="/"
              className="border-2 border-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold hover:bg-gray-50 transition"
            >
              Open Store
            </Link>

          </div>

        </div>


        {/* NOTICE */}

        <div className="mt-6 bg-[#fff8e8] border border-[#ead9ad] rounded-2xl p-5">

          <p className="text-sm text-[#7b1e1e]">
            <strong>Development mode:</strong>{" "}
            Your admin dashboard is currently running locally.
            Before launching the store publicly, we'll add proper
            authentication and secure the admin area.
          </p>

        </div>

      </section>

    </main>
  );
}