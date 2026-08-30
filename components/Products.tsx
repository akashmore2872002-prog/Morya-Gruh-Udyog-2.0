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

function getCategory(
  product: Product
): Category {
  const name =
    product.name.toLowerCase();

  if (
    name.includes("chakli")
  ) {
    return "Chakli";
  }

  if (
    name.includes("ladoo")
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
  const searchParams =
    useSearchParams();

  const categoryFromUrl =
    searchParams.get("category");

  const [
    products,
    setProducts,
  ] = useState<Product[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState<Category>("All");

  /*
   * READ CATEGORY FROM URL
   *
   * Example:
   * /?category=Chakli#products
   *
   * This makes the Category cards
   * show only that category.
   */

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

  /*
   * LOAD PRODUCTS
   */

  const loadProducts =
    async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await fetch(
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

        if (
          !data ||
          !Array.isArray(
            data.products
          )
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
                product.image.trim() !==
                  ""
                  ? product.image
                  : "/products/chakli.jpg",

              stock:
                typeof product.stock ===
                "number"
                  ? product.stock
                  : Number(
                      product.stock
                    ) || 0,
            })
          );

        setProducts(
          normalized
        );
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

  /*
   * FILTER PRODUCTS
   */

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
          getCategory(
            product
          ) ===
          selectedCategory
      );
    }, [
      products,
      selectedCategory,
    ]);

  const categories: Category[] =
    [
      "All",
      "Chakli",
      "Ladoo",
      "Faral",
      "Snacks",
    ];

  return (
    <section
      id="products"
      className="py-16 sm:py-20 bg-[#fffaf3]"
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* HEADER */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-sm font-extrabold tracking-[0.2em] uppercase text-[#a15c32]">
            Our Homemade Collection
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#24120f]">
            Traditional Taste,
            <span className="text-[#7b1e1e]">
              {" "}
              Made With Love
            </span>
          </h2>

          <p className="mt-4 text-gray-600">
            Fresh homemade Maharashtrian
            delicacies prepared with
            traditional recipes and
            quality ingredients.
          </p>

        </div>

        {/* CATEGORY FILTER */}

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          {categories.map(
            (category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setSelectedCategory(
                    category
                  )
                }
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition ${
                  selectedCategory ===
                  category
                    ? "bg-[#7b1e1e] text-white shadow-md"
                    : "bg-white text-[#7b1e1e] border border-[#e7d7c4] hover:bg-[#fff0dc]"
                }`}
              >
                {category}
              </button>
            )
          )}

        </div>

        {/* LOADING */}

        {loading && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {Array.from({
              length: 8,
            }).map(
              (_, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#eadfce] animate-pulse"
                >

                  <div className="aspect-square bg-gray-200" />

                  <div className="p-5">

                    <div className="h-6 bg-gray-200 rounded w-3/4" />

                    <div className="mt-3 h-4 bg-gray-200 rounded w-full" />

                    <div className="mt-2 h-4 bg-gray-200 rounded w-2/3" />

                    <div className="mt-5 h-8 bg-gray-200 rounded w-1/2" />

                    <div className="mt-5 h-11 bg-gray-200 rounded-full" />

                  </div>

                </div>
              )
            )}

          </div>
        )}

        {/* ERROR */}

        {!loading &&
          error && (
            <div className="mt-12 max-w-xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 text-center">

              <p className="text-red-700 font-bold">
                Unable to load products
              </p>

              <p className="text-red-600 text-sm mt-2">
                {error}
              </p>

              <button
                type="button"
                onClick={
                  loadProducts
                }
                className="mt-5 bg-[#7b1e1e] text-white px-6 py-3 rounded-full font-bold"
              >
                Try Again
              </button>

            </div>
          )}

        {/* PRODUCTS */}

        {!loading &&
          !error &&
          filteredProducts.length >
            0 && (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {filteredProducts.map(
                (product) => (
                  <ProductCard
                    key={
                      product.id
                    }
                    id={
                      product.id
                    }
                    name={
                      product.name
                    }
                    description={
                      product.description
                    }
                    price={
                      product.price
                    }
                    weight={
                      product.weight
                    }
                    image={
                      product.image
                    }
                    stock={
                      product.stock
                    }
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
            <div className="mt-12 text-center">

              <div className="text-5xl">
                🍘
              </div>

              <h3 className="mt-4 text-xl font-bold text-[#24120f]">
                No products found
              </h3>

              <p className="mt-2 text-gray-500">
                Try another category.
              </p>

            </div>
          )}

        {/* PRODUCT COUNT */}

        {!loading &&
          !error &&
          products.length >
            0 && (
            <p className="mt-10 text-center text-sm text-gray-500">
              Showing{" "}
              {
                filteredProducts.length
              }{" "}
              of{" "}
              {products.length}{" "}
              products
            </p>
          )}

      </div>

    </section>
  );
}