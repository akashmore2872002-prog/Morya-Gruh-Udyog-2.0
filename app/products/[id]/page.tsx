"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export default function ProductDetailPage() {
  const params = useParams();

  const id = String(params.id || "");

  const { addToCart } = useCart();

  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [quantity, setQuantity] =
    useState(1);

  const [added, setAdded] =
    useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);

        const response = await fetch(
          "/api/products",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load product"
          );
        }

        const data = await response.json();

        const foundProduct =
          (data.products || []).find(
            (item: Product) =>
              String(item.id) === id
          );

        setProduct(
          foundProduct || null
        );
      } catch (error) {
        console.error(
          "Product loading error:",
          error
        );

        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      loadProduct();
    }
  }, [id]);

  const increaseQuantity = () => {
    if (!product) return;

    setQuantity((current) =>
      Math.min(
        current + 1,
        product.stock
      )
    );
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (product.stock <= 0) {
      return;
    }

    /*
     * IMPORTANT:
     *
     * CartItem requires id.
     * We MUST send product.id here.
     */

addToCart({
   id: String(product.id),
  name: product.name,
  price: product.price,
  image: product.image,
  quantity,
});

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fffdf8] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-[#7b1e1e] rounded-full animate-spin mx-auto" />

          <p className="mt-5 text-gray-500">
            Loading product...
          </p>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#fffdf8]">
        <div className="max-w-5xl mx-auto px-5 py-24 text-center">

          <div className="text-6xl">
            🛒
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-[#7b1e1e]">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            Sorry, we couldn&apos;t find this
            product.
          </p>

          <Link
            href="/#products"
            className="inline-block mt-8 bg-[#7b1e1e] text-white px-8 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            ← Back to Products
          </Link>

        </div>
      </main>
    );
  }

  const totalPrice =
    product.price * quantity;

  return (
    <main className="min-h-screen bg-[#fffdf8]">

      {/* TOP NAVIGATION */}

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">

        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-[#7b1e1e] font-bold hover:text-[#d4a017] transition"
        >
          ← Back to Products
        </Link>

      </div>


      {/* PRODUCT SECTION */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* IMAGE */}

          <div className="relative w-full aspect-square max-h-[600px] rounded-3xl overflow-hidden bg-gray-100">

            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl">
                🛍️
              </div>
            )}

          </div>


          {/* DETAILS */}

          <div className="pt-2 lg:pt-8">

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4a017]">
              Morya Gruh Udyog
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight text-[#7b1e1e]">
              {product.name}
            </h1>

            <div className="mt-5 h-px bg-gray-200" />

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              {product.description}
            </p>


            {/* PRICE */}

            <div className="mt-7">
              <span className="text-4xl font-extrabold text-[#d4a017]">
                ₹{product.price}
              </span>
            </div>


            {/* STOCK */}

            <div className="mt-4">

              {product.stock > 0 ? (
                <span className="inline-flex px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-bold">
                  ✓ In Stock
                </span>
              ) : (
                <span className="inline-flex px-4 py-2 rounded-full bg-red-50 text-red-600 text-sm font-bold">
                  Out of Stock
                </span>
              )}

            </div>


            {/* QUANTITY */}

            {product.stock > 0 && (
              <div className="mt-8">

                <p className="font-bold text-gray-700">
                  Quantity
                </p>

                <div className="mt-3 flex items-center border border-gray-200 rounded-full w-fit overflow-hidden bg-white">

                  <button
                    type="button"
                    onClick={
                      decreaseQuantity
                    }
                    className="w-12 h-12 text-xl font-bold text-[#7b1e1e] hover:bg-[#fff8e8] transition"
                  >
                    −
                  </button>

                  <span className="w-14 text-center font-bold text-gray-800">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={
                      increaseQuantity
                    }
                    disabled={
                      quantity >=
                      product.stock
                    }
                    className="w-12 h-12 text-xl font-bold text-[#7b1e1e] hover:bg-[#fff8e8] transition disabled:opacity-40"
                  >
                    +
                  </button>

                </div>

              </div>
            )}


            {/* TOTAL */}

            {product.stock > 0 && (
              <div className="mt-6 flex items-center justify-between bg-white rounded-2xl px-5 py-4">

                <span className="font-semibold text-gray-600">
                  Total
                </span>

                <span className="text-xl font-extrabold text-[#7b1e1e]">
                  ₹{totalPrice}
                </span>

              </div>
            )}


            {/* ADD TO CART */}

            <button
              type="button"
              onClick={
                handleAddToCart
              }
              disabled={
                product.stock <= 0
              }
              className={`w-full mt-6 py-4 rounded-full font-bold text-lg transition ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-[#7b1e1e] text-white hover:bg-[#5e1515]"
              } ${
                product.stock <= 0
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              {added
                ? "✓ Added to Cart"
                : product.stock <= 0
                ? "Out of Stock"
                : "🛒 Add to Cart"}
            </button>


            {/* BUY NOW */}

            <Link
              href={
                product.stock > 0
                  ? `/order?product=${encodeURIComponent(
                      product.name
                    )}&price=${
                      product.price
                    }&quantity=${
                      quantity
                    }`
                  : "#"
              }
              className={`block w-full mt-4 text-center border-2 border-[#7b1e1e] text-[#7b1e1e] py-4 rounded-full font-bold text-lg transition ${
                product.stock > 0
                  ? "hover:bg-[#7b1e1e] hover:text-white"
                  : "opacity-50 pointer-events-none"
              }`}
            >
              Buy Now
            </Link>


            {/* TRUST FEATURES */}

            <div className="grid grid-cols-3 gap-3 mt-8">

              <div className="bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl">
                  🏠
                </div>

                <p className="mt-2 text-xs font-bold text-gray-600">
                  Homemade
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl">
                  🌾
                </div>

                <p className="mt-2 text-xs font-bold text-gray-600">
                  Quality
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl">
                  ❤️
                </div>

                <p className="mt-2 text-xs font-bold text-gray-600">
                  Made With Care
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* PRODUCT INFORMATION */}

      <section className="border-t border-gray-200 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">

          <h2 className="text-2xl font-extrabold text-[#7b1e1e]">
            Why Choose Morya?
          </h2>

          <div className="mt-8 grid md:grid-cols-3 gap-6">

            <div className="rounded-2xl bg-[#fffdf8] p-6">

              <div className="text-3xl">
                🌾
              </div>

              <h3 className="mt-4 font-extrabold">
                Authentic Ingredients
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                We focus on traditional
                ingredients and authentic
                Maharashtrian flavours.
              </p>

            </div>


            <div className="rounded-2xl bg-[#fffdf8] p-6">

              <div className="text-3xl">
                👩‍🍳
              </div>

              <h3 className="mt-4 font-extrabold">
                Homemade Taste
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                Prepared with care to bring
                the familiar taste of homemade
                food to your home.
              </p>

            </div>


            <div className="rounded-2xl bg-[#fffdf8] p-6">

              <div className="text-3xl">
                ❤️
              </div>

              <h3 className="mt-4 font-extrabold">
                Made With Care
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                Every product is prepared with
                attention to quality and freshness.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}