import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import WhyChoose from "@/components/WhyChoose";
import FestivalCollection from "@/components/FestivalCollection";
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

      <Products />

      <WhyChoose />

      <FestivalCollection />

      <About />

      <Reviews />

      <HowToOrder />

      <Footer />

      <Contact />

    </main>
  );
}