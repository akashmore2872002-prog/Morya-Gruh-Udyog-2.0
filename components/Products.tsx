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
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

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
        const response = await fetch("/api/products", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();

        setProducts(data.products || []);
      } catch (error) {
        console.error("Products loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        getProductCategory(product) === activeCategory;

      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [
    products,
    activeCategory,
    searchQuery,
  ]);

  return (
    <section
      id="products"
      className="px-5 sm:px-10 py-16 bg-[#fffdf8]"
    >

      {/* HEADER */}

      <div className="text-center max-w-3xl mx-auto">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4a017]">
          Morya Gruh Udyog
        </p>

        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
          Our Products
        </h2>

        <p className="mt-4 text-gray-500">
          Discover authentic Maharashtrian flavours,
          homemade with care.
        </p>

      </div>


      {/* CATEGORY FILTER */}

      <div className="mt-10 flex flex-wrap justify-center gap-3">

        {categories.map((category) => {

          const active =
            activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(category)
              }
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                active
                  ? "bg-[#7b1e1e] text-white shadow-lg"
                  : "bg-white text-[#7b1e1e] border border-[#eadfd5] hover:bg-[#fff3dc]"
              }`}
            >
              {category}
            </button>
          );
        })}

      </div>


      {/* SEARCH RESULT MESSAGE */}

      {!loading && searchQuery && (
        <div className="max-w-7xl mx-auto mt-8">

          <p className="text-sm text-gray-500">

            Search results for{" "}

            <span className="font-bold text-[#7b1e1e]">
              &quot;{searchQuery}&quot;
            </span>

            {" "}—{" "}

            <span className="font-bold text-[#7b1e1e]">
              {filteredProducts.length}
            </span>

            {" "}
            product
            {filteredProducts.length !== 1 ? "s" : ""}

          </p>

        </div>
      )}


      {/* NORMAL RESULT COUNT */}

      {!loading && !searchQuery && (
        <div className="max-w-7xl mx-auto mt-8">

          <p className="text-sm text-gray-500">

            Showing{" "}

            <span className="font-bold text-[#7b1e1e]">
              {filteredProducts.length}
            </span>

            {" "}
            product
            {filteredProducts.length !== 1 ? "s" : ""}

          </p>

        </div>
      )}


      {/* LOADING */}

      {loading && (
        <div className="mt-14 text-center">

          <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-[#7b1e1e] rounded-full animate-spin" />

          <p className="mt-4 text-gray-500">
            Loading products...
          </p>

        </div>
      )}


      {/* PRODUCTS */}

      {!loading && filteredProducts.length > 0 && (

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 max-w-7xl mx-auto">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={`₹${product.price}`}
              image={product.image}
            />

          ))}

        </div>

      )}


      {/* NO RESULTS */}

      {!loading && filteredProducts.length === 0 && (

        <div className="mt-12 max-w-xl mx-auto text-center bg-white rounded-3xl p-10 shadow-sm">

          <div className="text-5xl">
            🔍
          </div>

          <h3 className="mt-5 text-xl font-bold text-[#7b1e1e]">
            No products found
          </h3>

          <p className="mt-2 text-gray-500">
            Try another product name or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");

              window.history.replaceState(
                {},
                "",
                "/#products"
              );
            }}
            className="mt-6 px-6 py-3 rounded-full bg-[#7b1e1e] text-white font-bold"
          >
            View All Products
          </button>

        </div>

      )}

    </section>
  );
}