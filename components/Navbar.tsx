"use client";

import Image from "next/image";
import { motion } from "framer-motion";


export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-white shadow-md">


      {/* Logo + Brand Name */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >

        <Image
          src="/logo.png"
          alt="Morya Gruh Udyog Logo"
          width={60}
          height={60}
          className="rounded-full"
        />


        <h1 className="text-2xl font-bold text-[#7b1e1b]">
          मोरया गृह उद्योग
        </h1>

      </motion.div>



      {/* Menu */}
      <div className="space-x-6">


        <a
          href="/"
          className="hover:text-[#d4a017]"
        >
          Home
        </a>


        <a
          href="#products"
          className="hover:text-[#d4a017]"
        >
          Products
        </a>


        <a
          href="#about"
          className="hover:text-[#d4a017]"
        >
          About
        </a>


        <a
          href="#contact"
          className="hover:text-[#d4a017]"
        >
          Contact
        </a>


      </div>


    </nav>
  );
}