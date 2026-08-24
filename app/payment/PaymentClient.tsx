"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import PaymentClient from "./PaymentClient";

function PaymentLoading() {
  return (
    <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">
      <div className="bg-white rounded-3xl shadow-lg p-8 text-center max-w-lg w-full">
        <div className="text-4xl">💳</div>

        <h1 className="mt-4 text-2xl font-extrabold text-[#7b1e1e]">
          Loading Payment...
        </h1>

        <p className="mt-2 text-gray-500">
          Please wait while we prepare your secure payment.
        </p>
      </div>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<PaymentLoading />}>
      <PaymentClient />
    </Suspense>
  );
}