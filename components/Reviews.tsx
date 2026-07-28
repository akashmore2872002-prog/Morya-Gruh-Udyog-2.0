"use client";

import { motion } from "framer-motion";


export default function Reviews() {

  const reviews = [
    {
      name: "Priya Patil",
      review:
        "Amazing taste! The chakli was crispy and had an authentic homemade flavour.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Rahul More",
      review:
        "Ordered Diwali Faral for my family. Fresh, delicious and perfectly packed.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Sneha Joshi",
      review:
        "The ladoos are very tasty. Feels like traditional homemade food.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];


  return (
    <section className="px-10 py-16 bg-[#fff1d6]">

      <h2 className="text-3xl font-bold text-center text-[#7b1e1e]">
        Customer Reviews
      </h2>


      <p className="text-center mt-3 text-gray-600">
        What our customers say about Morya Gruh Udyog
      </p>


      <div className="grid md:grid-cols-3 gap-8 mt-10">


        {reviews.map((item, index) => (

          <motion.div

            key={index}

            initial={{
              opacity: 0,
              y: 50
            }}

            whileInView={{
              opacity: 1,
              y: 0
            }}

            viewport={{
              once: true
            }}

            transition={{
              duration: 0.5,
              delay: index * 0.2
            }}

            whileHover={{
              scale: 1.05
            }}

            className="bg-white rounded-xl shadow-lg p-6 text-center"

          >


            <div className="text-2xl">
              {item.rating}
            </div>


            <p className="mt-4 text-gray-600">
              "{item.review}"
            </p>


            <h3 className="mt-5 font-bold text-[#7b1e1e]">
              {item.name}
            </h3>


          </motion.div>

        ))}


      </div>


    </section>
  );
}