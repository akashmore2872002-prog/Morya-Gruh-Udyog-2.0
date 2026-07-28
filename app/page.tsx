import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Reviews from "@/components/Reviews";


export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Products />

      <About />

      <Reviews />

      <Contact />

    </main>
  );
}