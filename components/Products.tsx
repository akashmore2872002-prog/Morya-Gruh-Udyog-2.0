import ProductCard from "./ProductCard";

export default function Products() {

  const products = [
    {
      name: "Bhajani Chakli",
      description: "Traditional crispy homemade chakli",
      price: "₹180 / 250g",
      image: "/products/chakli.jpg",
    },
    {
      name: "Special Ladoo",
      description: "Fresh homemade delicious ladoo",
      price: "₹250 / box",
      image: "/products/ladoo.jpg",
    },
    {
      name: "Diwali Faral",
      description: "Festival special homemade snacks",
      price: "₹500 / box",
      image: "/products/faral.jpg",
    },
  ];


  return (
    <section id="products" className="px-10 py-16">


      <h2 className="text-3xl font-bold text-center text-[#7b1e1e]">
        Our Products
      </h2>


      <div className="grid md:grid-cols-3 gap-8 mt-10">


        {products.map((product, index) => (

          <ProductCard
            key={index}
            name={product.name}
            description={product.description}
            price={product.price}
            image={product.image}
          />

        ))}


      </div>


    </section>
  );
}