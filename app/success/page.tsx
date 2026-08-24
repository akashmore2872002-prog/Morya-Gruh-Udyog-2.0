import { Suspense } from "react";
import SuccessClient from "./SuccessClient";

function SuccessLoading() {
  return (
    <main className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-5">
      <div className="bg-white rounded-3xl shadow-lg p-8 text-center max-w-lg w-full">
        <div className="text-5xl">✅</div>

        <h1 className="mt-5 text-2xl font-extrabold text-[#7b1e1e]">
          Processing Your Order...
        </h1>

        <p className="mt-2 text-gray-500">
          Please wait while we load your order confirmation.
        </p>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<SuccessLoading />}>
      <SuccessClient />
    </Suspense>
  );
}