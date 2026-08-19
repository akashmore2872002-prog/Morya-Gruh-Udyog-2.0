"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FeedbackPage() {
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  async function submitFeedback(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      city: formData.get("city"),
      product: formData.get("product"),
      title: formData.get("title"),
      rating,
      feedback: formData.get("feedback"),
    };

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setMessage("🎉 Thank you! Your review has been submitted.");

        form.reset();
        setRating(5);

        setTimeout(() => {
          router.push("/");
        }, 2000);
      } else {
        setMessage("Something went wrong.");
      }
    } catch {
      setMessage("Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen bg-[#fff8e8] py-12 px-5">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center text-[#7b1e1e]">
          Share Your Experience
        </h1>

        <p className="text-center text-gray-600 mt-2">
          Your feedback helps us improve our homemade products.
        </p>

        <form onSubmit={submitFeedback} className="mt-8 space-y-5">

          {/* Rating */}
          <div>
            <label className="font-semibold block mb-2">
              Rating
            </label>

            <div className="flex gap-2 text-4xl">
              {[1,2,3,4,5].map((star)=>(
                <button
                  key={star}
                  type="button"
                  onClick={()=>setRating(star)}
                >
                  {star <= rating ? "⭐" : "☆"}
                </button>
              ))}
            </div>
          </div>

          {/* Review Title */}
          <div>
            <label className="font-semibold">
              Review Title
            </label>

            <input
              name="title"
              required
              placeholder="Example: Excellent Quality"
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          {/* Product */}
          <div>
            <label className="font-semibold">
              Product
            </label>

            <select
              name="product"
              required
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option value="">Select Product</option>
              <option>Bhajani Chakli</option>
              <option>Special Ladoo</option>
              <option>Diwali Faral</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <label className="font-semibold">
              Your Name
            </label>

            <input
              name="name"
              required
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          {/* City */}
          <div>
            <label className="font-semibold">
              City
            </label>

            <input
              name="city"
              required
              placeholder="Pune"
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          {/* Feedback */}
          <div>
            <label className="font-semibold">
              Your Review
            </label>

            <textarea
              name="feedback"
              required
              rows={5}
              placeholder="Tell us about your experience..."
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div className="flex gap-4">

            <button
              type="button"
              onClick={()=>router.back()}
              className="w-1/2 py-3 rounded-full bg-gray-300 hover:bg-gray-400"
            >
              Back
            </button>

            <button
              type="submit"
              className="w-1/2 py-3 rounded-full bg-[#7b1e1e] text-white hover:bg-[#5e1515]"
            >
              Submit Review
            </button>

          </div>

          {message && (
            <p className="text-center text-green-600 font-semibold">
              {message}
            </p>
          )}

        </form>

      </div>
    </div>
  );
}