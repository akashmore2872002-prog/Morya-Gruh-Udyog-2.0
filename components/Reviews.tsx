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
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm text-gray-500 sm:text-base">
            Loading customer reviews...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reviews"
      className="overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HEADING
        ===================================================== */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d4a017] sm:text-sm sm:tracking-[0.2em]">
            Loved By Our Customers
          </p>

          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#7b1e1e] sm:text-4xl md:text-5xl">
            Customer Reviews
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:mt-4 sm:text-base sm:leading-relaxed lg:text-lg">
            Real experiences from customers who have tasted
            Morya Gruh Udyog.
          </p>

        </div>


        {/* =====================================================
            EMPTY STATE
        ===================================================== */}

        {reviews.length === 0 ? (

          <div className="mx-auto mt-8 w-full max-w-xl rounded-2xl bg-[#fff8e8] p-6 text-center sm:mt-12 sm:p-8">

            <div className="text-4xl sm:text-5xl">
              ⭐
            </div>

            <h3 className="mt-4 text-lg font-bold text-[#7b1e1e] sm:text-xl">
              Be the first to review Morya!
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base">
              Your feedback helps us serve you better.
            </p>

          </div>

        ) : (

          /* =====================================================
             REVIEW CARDS
          ===================================================== */

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">

            {reviews.map((review) => (

              <article
                key={review.id}
                className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-[#fffdf8] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
              >

                {/* =================================================
                    QUOTE
                ================================================= */}

                <div className="pointer-events-none absolute right-4 top-3 font-serif text-4xl leading-none text-[#d4a017]/20 sm:right-6 sm:top-5 sm:text-5xl">
                  “
                </div>


                {/* =================================================
                    RATING
                ================================================= */}

                <div className="relative flex items-center gap-1">

                  <span className="text-base tracking-wide text-[#d4a017] sm:text-lg">
                    {"★".repeat(
                      Math.max(
                        0,
                        Math.min(5, review.rating)
                      )
                    )}
                  </span>

                </div>


                {/* =================================================
                    TITLE
                ================================================= */}

                {review.title && (
                  <h3 className="relative mt-3 break-words text-base font-bold leading-6 text-[#7b1e1e] sm:mt-4 sm:text-lg">
                    {review.title}
                  </h3>
                )}


                {/* =================================================
                    PRODUCT
                ================================================= */}

                {review.product && (
                  <p className="mt-2 break-words text-[10px] font-semibold uppercase tracking-wide text-gray-500 sm:text-xs">
                    {review.product}
                  </p>
                )}


                {/* =================================================
                    FEEDBACK
                ================================================= */}

                <p className="mt-4 break-words text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                  "{review.feedback}"
                </p>


                {/* =================================================
                    CUSTOMER
                ================================================= */}

                <div className="mt-auto pt-5">

                  <div className="flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">

                      <p className="break-words text-sm font-bold text-gray-800 sm:text-base">
                        {review.name}
                      </p>

                      {review.city && (
                        <p className="mt-1 break-words text-xs text-gray-500 sm:text-sm">
                          📍 {review.city}
                        </p>
                      )}

                    </div>


                    {/* VERIFIED */}

                    {review.verified && (
                      <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700 sm:px-3 sm:text-xs">
                        ✓ Verified
                      </span>
                    )}

                  </div>


                  {/* =================================================
                      DATE
                  ================================================= */}

                  <p className="mt-3 text-[10px] text-gray-400 sm:text-xs">
                    {review.date}
                  </p>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}