"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  stock: number;
};

type Category =
  | "All"
  | "Chakli"
  | "Ladoo"
  | "Faral"
  | "Snacks";

function getCategory(product: Product): Category {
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
    name.includes("shankarpali") ||
    name.includes("karanji") ||
    name.includes("sajuri")
  ) {
    return "Faral";
  }

  if (
    name.includes("chivda") ||
    name.includes("bhadang")
  ) {
    return "Snacks";
  }

  return "Faral";
}

export default function Products() {
  const searchParams = useSearchParams();

  const categoryFromUrl =
    searchParams.get("category");

  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All");

  /* =========================
     URL CATEGORY
  ========================= */

  useEffect(() => {
    if (
      categoryFromUrl === "Chakli" ||
      categoryFromUrl === "Ladoo" ||
      categoryFromUrl === "Faral" ||
      categoryFromUrl === "Snacks"
    ) {
      setSelectedCategory(
        categoryFromUrl
      );
    } else {
      setSelectedCategory("All");
    }
  }, [categoryFromUrl]);

  /* =========================
     LOAD PRODUCTS
  ========================= */

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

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

      const data = await response.json();

      if (
        !data ||
        !Array.isArray(data.products)
      ) {
        throw new Error(
          "Invalid product data"
        );
      }

      const normalized =
        data.products.map(
          (
            product: Partial<Product>,
            index: number
          ) => ({
            id:
              product.id ||
              `product-${index}`,

            name:
              product.name ||
              "Morya Product",

            description:
              product.description ||
              "Fresh homemade traditional product.",

            price:
              typeof product.price ===
              "number"
                ? product.price
                : Number(
                    product.price
                  ) || 0,

            weight:
              product.weight ||
              "1 kg",

            image:
              typeof product.image ===
                "string" &&
              product.image.trim() !== ""
                ? product.image
                : "/products/Bhajani%20Chakli.jpg",

            stock:
              typeof product.stock ===
              "number"
                ? product.stock
                : Number(
                    product.stock
                  ) || 0,
          })
        );

      setProducts(normalized);
    } catch (error) {
      console.error(
        "Products loading error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* =========================
     FILTER PRODUCTS
  ========================= */

  const filteredProducts =
    useMemo(() => {
      if (
        selectedCategory ===
        "All"
      ) {
        return products;
      }

      return products.filter(
        (product) =>
          getCategory(product) ===
          selectedCategory
      );
    }, [
      products,
      selectedCategory,
    ]);

  /* =========================
     CATEGORIES
  ========================= */

  const categories: Category[] = [
    "All",
    "Chakli",
    "Ladoo",
    "Faral",
    "Snacks",
  ];

  /* =========================
     CATEGORY CHANGE
  ========================= */

  const handleCategoryChange = (
    category: Category
  ) => {
    setSelectedCategory(category);

    const url = new URL(
      window.location.href
    );

    if (category === "All") {
      url.searchParams.delete(
        "category"
      );
    } else {
      url.searchParams.set(
        "category",
        category
      );
    }

    window.history.pushState(
      {},
      "",
      url.toString()
    );

    setTimeout(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  return (
    <section
      id="products"
      className="w-full overflow-hidden bg-[#fffaf3] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}

        <div className="mx-auto w-full max-w-3xl text-center">

          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#a15c32] sm:text-sm sm:tracking-[0.2em]">
            Our Homemade Collection
          </p>

          <h2 className="mt-2 break-words text-3xl font-extrabold leading-tight text-[#24120f] sm:mt-3 sm:text-4xl md:text-5xl">
            Traditional Taste,
            <span className="text-[#7b1e1e]">
              {" "}
              Made With Love
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl px-1 text-sm leading-6 text-gray-600 sm:mt-4 sm:px-0 sm:text-base sm:leading-relaxed lg:text-lg">
            Fresh homemade Maharashtrian
            delicacies prepared with
            traditional recipes and
            quality ingredients.
          </p>

        </div>

        {/* CATEGORY FILTER */}

        <div className="mt-7 flex w-full flex-wrap justify-center gap-2 px-1 sm:mt-8 sm:gap-3">

          {categories.map(
            (category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  handleCategoryChange(
                    category
                  )
                }
                className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-bold transition sm:px-5 sm:py-2.5 sm:text-sm ${
                  selectedCategory ===
                  category
                    ? "bg-[#7b1e1e] text-white shadow-md"
                    : "border border-[#e7d7c4] bg-white text-[#7b1e1e] hover:bg-[#fff0dc]"
                }`}
              >
                {category}
              </button>
            )
          )}

        </div>

        {/* SELECTED CATEGORY */}

        {!loading &&
          !error &&
          selectedCategory !==
            "All" && (
            <div className="mt-6 text-center sm:mt-8">

              <p className="text-xs text-gray-500 sm:text-sm">
                Showing products from
              </p>

              <h3 className="mt-1 break-words text-xl font-extrabold text-[#7b1e1e] sm:text-2xl">
                {selectedCategory}
              </h3>

            </div>
          )}

        {/* LOADING */}

        {loading && (
          <div className="mt-8 grid w-full grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">

            {Array.from({
              length: 8,
            }).map(
              (_, index) => (
                <div
                  key={index}
                  className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm animate-pulse sm:rounded-3xl"
                >

                  <div className="aspect-square w-full bg-gray-200" />

                  <div className="p-3 sm:p-5">

                    <div className="h-5 w-3/4 rounded bg-gray-200 sm:h-6" />

                    <div className="mt-3 h-4 w-full rounded bg-gray-200" />

                    <div className="mt-2 h-4 w-2/3 rounded bg-gray-200" />

                    <div className="mt-5 h-7 w-1/2 rounded bg-gray-200" />

                    <div className="mt-5 h-10 w-full rounded-full bg-gray-200" />

                  </div>

                </div>
              )
            )}

          </div>
        )}

        {/* ERROR */}

        {!loading &&
          error && (
            <div className="mx-auto mt-8 w-full max-w-xl rounded-2xl border border-red-200 bg-red-50 p-5 text-center sm:mt-12 sm:p-6">

              <p className="font-bold text-red-700">
                Unable to load products
              </p>

              <p className="mt-2 break-words text-sm text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={loadProducts}
                className="mt-5 min-h-[46px] rounded-full bg-[#7b1e1e] px-6 py-3 text-sm font-bold text-white"
              >
                Try Again
              </button>

            </div>
          )}

        {/* PRODUCT GRID */}

        {!loading &&
          !error &&
          filteredProducts.length >
            0 && (
            <div className="mt-8 grid w-full min-w-0 grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">

              {filteredProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    description={
                      product.description
                    }
                    price={product.price}
                    weight={product.weight}
                    image={product.image}
                    stock={product.stock}
                  />
                )
              )}

            </div>
          )}

        {/* NO PRODUCTS */}

        {!loading &&
          !error &&
          filteredProducts.length ===
            0 && (
            <div className="mx-auto mt-8 w-full max-w-xl text-center sm:mt-12">

              <div className="text-4xl sm:text-5xl">
                🍘
              </div>

              <h3 className="mt-4 break-words text-lg font-bold text-[#24120f] sm:text-xl">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Try another category.
              </p>

            </div>
          )}

        {/* PRODUCT COUNT */}

        {!loading &&
          !error &&
          products.length >
            0 && (
            <p className="mt-8 text-center text-xs text-gray-500 sm:mt-10 sm:text-sm">
              Showing{" "}
              {filteredProducts.length}{" "}
              of {products.length}{" "}
              products
            </p>
          )}

      </div>
    </section>
  );
}