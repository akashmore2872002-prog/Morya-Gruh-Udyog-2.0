import { Suspense } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import WhyChoose from "@/components/WhyChoose";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Reviews from "@/components/Reviews";
import HowToOrder from "@/components/HowToOrder";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Categories />

      <Suspense
        fallback={
          <section className="py-16 sm:py-20 bg-[#fffaf3]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="text-center text-gray-500">
                Loading products...
              </div>
            </div>
          </section>
        }
      >
        <Products />
      </Suspense>

      <WhyChoose />

      <About />

      <Reviews />

      <HowToOrder />

      <Footer />

      <Contact />

    </main>
  );
}