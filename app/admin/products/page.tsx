"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [stock, setStock] = useState("");

  const [saving, setSaving] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/products", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();

      setProducts(data.products || []);
    } catch (error) {
      console.error("Products error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setImage("");
    setStock("");
  };

  const addProduct = async () => {
    if (!name.trim()) {
      alert("Please enter product name.");
      return;
    }

    if (!price) {
      alert("Please enter product price.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          price: Number(price),
          image,
          stock: Number(stock || 0),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Unable to add product.");
        return;
      }

      setProducts((current) => [
        ...current,
        data.product,
      ]);

      resetForm();
      setShowForm(false);

      alert("Product added successfully!");
    } catch (error) {
      console.error("Add product error:", error);

      alert("Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Unable to delete product.");
        return;
      }

      setProducts(data.products || []);
    } catch (error) {
      console.error("Delete product error:", error);

      alert("Unable to delete product.");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f5f1]">

      {/* HEADER */}

      <header className="bg-[#24120f] text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <div>

            <Link
              href="/admin"
              className="text-xl font-extrabold"
            >
              Morya Admin
            </Link>

            <p className="text-sm text-white/50 mt-1">
              Product Management
            </p>

          </div>

          <Link
            href="/"
            className="text-sm font-bold text-white/80 hover:text-white"
          >
            View Website →
          </Link>

        </div>

      </header>


      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        {/* TITLE */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

          <div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#7b1e1e]">
              Products
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your Morya Gruh Udyog products.
            </p>

          </div>

          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="bg-[#7b1e1e] text-white px-6 py-3 rounded-full font-bold hover:bg-[#5e1515] transition"
          >
            {showForm ? "Close Form" : "+ Add Product"}
          </button>

        </div>


        {/* ADD PRODUCT FORM */}

        {showForm && (

          <div className="mt-8 bg-white rounded-3xl shadow-sm p-6 sm:p-8">

            <h2 className="text-2xl font-extrabold text-[#7b1e1e]">
              Add New Product
            </h2>

            <div className="mt-6 grid md:grid-cols-2 gap-5">

              {/* NAME */}

              <div>

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example: Karanji"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />

              </div>


              {/* PRICE */}

              <div>

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Price
                </label>

                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="250"
                  min="0"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />

              </div>


              {/* STOCK */}

              <div>

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Stock
                </label>

                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="50"
                  min="0"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />

              </div>


              {/* IMAGE */}

              <div>

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Image Path
                </label>

                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/products/product.jpg"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e]"
                />

              </div>


              {/* DESCRIPTION */}

              <div className="md:col-span-2">

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your product..."
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7b1e1e] resize-none"
                />

              </div>

            </div>


            {/* BUTTONS */}

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={addProduct}
                disabled={saving}
                className="bg-[#7b1e1e] text-white px-7 py-3 rounded-full font-bold hover:bg-[#5e1515] transition disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Product"}
              </button>

              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="border border-gray-300 px-7 py-3 rounded-full font-bold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

            </div>

          </div>

        )}


        {/* LOADING */}

        {loading && (

          <div className="mt-10 bg-white rounded-3xl p-10 text-center shadow-sm">

            <p className="text-gray-500">
              Loading products...
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading && products.length === 0 && !showForm && (

          <div className="mt-10 bg-white rounded-3xl p-10 text-center shadow-sm">

            <div className="text-5xl">
              📦
            </div>

            <h2 className="mt-4 text-xl font-extrabold text-[#7b1e1e]">
              No Products Found
            </h2>

            <p className="mt-2 text-gray-500">
              Click Add Product to create your first product.
            </p>

          </div>

        )}


        {/* PRODUCT GRID */}

        {!loading && products.length > 0 && (

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm"
              >

                {/* IMAGE */}

                <div className="h-56 bg-gray-100">

                  {product.image ? (

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />

                  ) : (

                    <div className="w-full h-full flex items-center justify-center text-5xl">
                      🍪
                    </div>

                  )}

                </div>


                {/* DETAILS */}

                <div className="p-5">

                  <h2 className="text-xl font-extrabold text-[#7b1e1e]">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                    {product.description}
                  </p>


                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-lg font-extrabold text-[#d4a017]">
                      ₹{product.price}
                    </span>

                    <span className="text-sm text-gray-500">
                      Stock: {product.stock}
                    </span>

                  </div>


                  {/* DELETE */}

                  <button
                    type="button"
                    onClick={() => deleteProduct(product.id)}
                    className="w-full mt-5 border border-red-200 text-red-600 py-2 rounded-full font-bold hover:bg-red-50 transition"
                  >
                    Delete Product
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}