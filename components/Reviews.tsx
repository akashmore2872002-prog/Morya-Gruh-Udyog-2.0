"use client";

import { useEffect, useState } from "react";

interface Review {
  id: number;
  name: string;
  city?: string;
  product?: string;
  title?: string;
  rating: number;
  feedback: string;
  date: string;
  approved: boolean;
  verified?: boolean;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const response = await fetch("/api/feedback/reviews");

        if (!response.ok) {
          throw new Error("Failed to load reviews");
        }

        const data: Review[] = await response.json();

        const approved = data.filter(
          (review) => review.approved
        );

        setReviews(approved);
      } catch (error) {
        console.error("Review loading error:", error);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  if (loading) {
    return (
      <section className="bg-white py-16 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500">
            Loading customer reviews...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reviews"
      className="bg-white py-16 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-[#d4a017] font-semibold uppercase tracking-[0.2em] text-sm">
            Loved By Our Customers
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e]">
            Customer Reviews
          </h2>

          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Real experiences from customers who have tasted
            Morya Gruh Udyog.
          </p>

        </div>


        {/* Empty State */}
        {reviews.length === 0 ? (
          <div className="mt-12 max-w-xl mx-auto text-center bg-[#fff8e8] rounded-2xl p-8">

            <div className="text-4xl">
              ⭐
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#7b1e1e]">
              Be the first to review Morya!
            </h3>

            <p className="mt-2 text-gray-600">
              Your feedback helps us serve you better.
            </p>

          </div>
        ) : (

          /* Review Cards */
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {reviews.map((review) => (

              <article
                key={review.id}
                className="relative bg-[#fffdf8] border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                {/* Quote */}
                <div className="absolute top-5 right-6 text-5xl text-[#d4a017]/20 font-serif">
                  “
                </div>


                {/* Rating */}
                <div className="flex items-center gap-1">

                  <span className="text-[#d4a017] text-lg tracking-wide">
                    {"★".repeat(Math.max(0, Math.min(5, review.rating)))}
                  </span>

                </div>


                {/* Title */}
                {review.title && (
                  <h3 className="mt-4 text-lg font-bold text-[#7b1e1e]">
                    {review.title}
                  </h3>
                )}


                {/* Product */}
                {review.product && (
                  <p className="mt-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {review.product}
                  </p>
                )}


                {/* Feedback */}
                <p className="mt-4 text-gray-700 leading-relaxed">
                  "{review.feedback}"
                </p>


                {/* Customer */}
                <div className="mt-6 pt-5 border-t border-gray-200 flex items-center justify-between gap-3">

                  <div>

                    <p className="font-bold text-gray-800">
                      {review.name}
                    </p>

                    {review.city && (
                      <p className="text-sm text-gray-500">
                        📍 {review.city}
                      </p>
                    )}

                  </div>


                  {review.verified && (
                    <span className="shrink-0 bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-semibold">
                      ✓ Verified
                    </span>
                  )}

                </div>


                {/* Date */}
                <p className="mt-4 text-xs text-gray-400">
                  {review.date}
                </p>

              </article>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}