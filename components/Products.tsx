"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  category?: string;
}

const categories = [
  "All",
  "Chakli",
  "Ladoo",
  "Faral",
  "Snacks",
];

function getProductCategory(product: Product) {
  if (product.category) {
    return product.category;
  }

  const name = product.name.toLowerCase();

  if (name.includes("chakli")) {
    return "Chakli";
  }

  if (
    name.includes("ladoo") ||
    name.includes("laddu")
  ) {
    return "Ladoo";
  }

  if (
    name.includes("faral") ||
    name.includes("karanji") ||
    name.includes("shankarpali")
  ) {
    return "Faral";
  }

  return "Snacks";
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] =
    useState("All");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const search = params.get("search");

    if (search) {
      setSearchQuery(search);
    }
  }, []);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(
          "/api/products",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load products"
          );
        }

        const data =
          await response.json();

        setProducts(
          data.products || []
        );
      } catch (error) {
        console.error(
          "Products loading error:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query =
      searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        getProductCategory(product) ===
          activeCategory;

      const matchesSearch =
        query === "" ||
        product.name
          .toLowerCase()
          .includes(query) ||
        product.description
          .toLowerCase()
          .includes(query);

      return (
        matchesCategory &&
        matchesSearch
      );
    });
  }, [
    products,
    activeCategory,
    searchQuery,
  ]);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#fffdf8] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20"
    >

      {/* =========================
          DECORATIVE BACKGROUND
      ========================= */}

      <div className="absolute -top-24 -left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#d4a017]/10 blur-3xl pointer-events-none" />

      <div className="absolute -bottom-24 -right-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#7b1e1e]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">


        {/* =========================
            HEADER
        ========================= */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#d4a017]">
            Morya Gruh Udyog
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#7b1e1e] leading-tight">
            Our Products
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-gray-500 leading-relaxed px-2">
            Discover authentic Maharashtrian flavours,
            homemade with care.
          </p>

        </div>


        {/* =========================
            CATEGORY FILTER
        ========================= */}

        <div className="mt-8 sm:mt-10">

          <div className="flex gap-2.5 sm:gap-3 overflow-x-auto sm:flex-wrap sm:justify-center pb-2 sm:pb-0 scrollbar-hide">

            {categories.map(
              (category) => {

                const active =
                  activeCategory ===
                  category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      setActiveCategory(
                        category
                      )
                    }
                    className={`shrink-0 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm transition-all duration-300 active:scale-95 ${
                      active
                        ? "bg-[#7b1e1e] text-white shadow-lg"
                        : "bg-white text-[#7b1e1e] border border-[#eadfd5] hover:bg-[#fff3dc]"
                    }`}
                  >
                    {category}
                  </button>
                );
              }
            )}

          </div>

        </div>


        {/* =========================
            SEARCH RESULT
        ========================= */}

        {!loading &&
          searchQuery && (

            <div className="mt-7 sm:mt-8">

              <p className="text-xs sm:text-sm text-gray-500">

                Search results for{" "}

                <span className="font-bold text-[#7b1e1e]">
                  &quot;{searchQuery}&quot;
                </span>

                {" "}—{" "}

                <span className="font-bold text-[#7b1e1e]">
                  {
                    filteredProducts.length
                  }
                </span>

                {" "}
                product
                {filteredProducts.length !==
                1
                  ? "s"
                  : ""}

              </p>

            </div>

          )}


        {/* =========================
            NORMAL RESULT COUNT
        ========================= */}

        {!loading &&
          !searchQuery && (

            <div className="mt-7 sm:mt-8">

              <p className="text-xs sm:text-sm text-gray-500">

                Showing{" "}

                <span className="font-bold text-[#7b1e1e]">
                  {
                    filteredProducts.length
                  }
                </span>

                {" "}
                product
                {filteredProducts.length !==
                1
                  ? "s"
                  : ""}

              </p>

            </div>

          )}


        {/* =========================
            LOADING
        ========================= */}

        {loading && (

          <div className="mt-14 text-center">

            <div className="inline-block w-9 h-9 border-4 border-gray-200 border-t-[#7b1e1e] rounded-full animate-spin" />

            <p className="mt-4 text-sm sm:text-base text-gray-500">
              Loading products...
            </p>

          </div>

        )}


        {/* =========================
            PRODUCTS
        ========================= */}

        {!loading &&
          filteredProducts.length >
            0 && (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mt-7 sm:mt-8">

              {filteredProducts.map(
                (product) => (

                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    description={
                      product.description
                    }
                    price={`₹${product.price}`}
                    image={
                      product.image
                    }
                  />

                )
              )}

            </div>

          )}


        {/* =========================
            NO RESULTS
        ========================= */}

        {!loading &&
          filteredProducts.length ===
            0 && (

            <div className="mt-10 sm:mt-12 max-w-xl mx-auto text-center bg-white rounded-3xl p-7 sm:p-10 shadow-sm border border-[#eadfd5]">

              <div className="text-5xl">
                🔍
              </div>

              <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#7b1e1e]">
                No products found
              </h3>

              <p className="mt-2 text-sm sm:text-base text-gray-500">
                Try another product name
                or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory(
                    "All"
                  );

                  window.history.replaceState(
                    {},
                    "",
                    "/#products"
                  );
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#7b1e1e] text-white font-bold hover:bg-[#5e1515] transition active:scale-95"
              >
                View All Products
              </button>

            </div>

          )}

      </div>

    </section>
  );
}