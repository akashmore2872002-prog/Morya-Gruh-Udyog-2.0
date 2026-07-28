"use client";

import { motion } from "framer-motion";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function ProductCard({
  name,
  description,
  price,
  image,
}: ProductCardProps) {

  const whatsappMessage = `
Hello Morya Gruh Udyog,

I would like to place an order.

👤 Customer Name:
📱 Mobile Number:
📍 Delivery Address:

🛍️ Product: ${name}
💰 Price: ${price}
📦 Quantity:

Please confirm my order, total amount and payment details.

Thank you!
`;

  const whatsappLink = `https://wa.me/918830042236?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        scale: 1.03,
        y: -8,
      }}
      className="bg-white rounded-2xl shadow-lg p-5 transition"
    >
      {/* Product Image */}
      <motion.img
        src={image}
        alt={name}
        className="w-full h-52 object-cover rounded-xl"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />

      {/* Product Name */}
      <h3 className="text-2xl font-bold mt-5 text-[#7b1e1e]">
        {name}
      </h3>

      {/* Description */}
      <p className="mt-2 text-gray-600">
        {description}
      </p>

      {/* Price */}
      <p className="mt-3 text-xl font-bold text-[#7b1e1e]">
        {price}
      </p>

      {/* Order Button */}
      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="mt-5 inline-block w-full text-center bg-[#25D366] text-white py-3 rounded-full font-semibold shadow-md hover:bg-green-600 transition"
      >
        📲 Order on WhatsApp
      </motion.a>
    </motion.div>
  );
}