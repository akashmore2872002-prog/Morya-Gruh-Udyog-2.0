"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);

  const numericPrice = Number(
    price.replace(/[^\d.]/g, "")
  );

  const handleAddToCart = () => {
    addToCart({
     id: Number(id),
      name,
      price: numericPrice,
      image,
      quantity: 1,
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-3xl overflow-hidden border border-[#eadfd5] shadow-sm hover:shadow-xl transition-shadow duration-300"
    >

      {/* =========================
          PRODUCT IMAGE
      ========================= */}

      <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] bg-[#f7f5f1] overflow-hidden">

        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* IMAGE OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

      </div>


      {/* =========================
          PRODUCT INFORMATION
      ========================= */}

      <div className="p-4 sm:p-5">

        {/* PRODUCT NAME */}

        <h3 className="text-lg sm:text-xl font-extrabold text-[#7b1e1e] leading-tight">
          {name}
        </h3>


        {/* DESCRIPTION */}

        <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-2 min-h-[40px]">
          {description}
        </p>


        {/* =========================
            PRICE + CART
        ========================= */}

        <div className="mt-5 flex items-center justify-between gap-3">

          {/* PRICE */}

          <p className="text-lg sm:text-xl font-extrabold text-gray-900 whitespace-nowrap">
            {price}
          </p>


          {/* ADD TO CART */}

          <motion.button
            type="button"
            onClick={handleAddToCart}
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.94,
            }}
            animate={
              added
                ? {
                    scale: [1, 1.08, 1],
                  }
                : {
                    scale: 1,
                  }
            }
            transition={{
              duration: 0.25,
            }}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-full font-bold text-sm sm:text-base text-white shadow-sm transition-colors duration-200 ${
              added
                ? "bg-green-600"
                : "bg-[#7b1e1e] hover:bg-[#5e1515]"
            }`}
          >

            {added ? (
              <span className="flex items-center justify-center gap-1.5">

                <motion.span
                  initial={{
                    scale: 0,
                    rotate: -45,
                  }}
                  animate={{
                    scale: 1,
                    rotate: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 20,
                  }}
                >
                  ✓
                </motion.span>

                Added

              </span>
            ) : (
              "Add To Cart"
            )}

          </motion.button>

        </div>

      </div>

    </motion.div>
  );
}