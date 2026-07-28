export default function Hero() {
  return (
    <section className="bg-[#fff1d6] px-10 py-20">

      <div className="max-w-6xl mx-auto">

        <div className="text-center">

          <h1 className="text-5xl font-bold text-[#7b1e1e] leading-tight">
            मोरया गृह उद्योग
          </h1>


          <h2 className="text-3xl font-semibold mt-4 text-[#d4a017]">
            Authentic Homemade Snacks
          </h2>


          <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto">
            Enjoy traditional flavours made with love.
            Fresh homemade snacks prepared with quality
            ingredients and authentic taste.
          </p>


          <div className="mt-8 flex justify-center gap-4">


            <a
              href="#products"
              className="bg-[#7b1e1e] text-white px-6 py-3 rounded-full"
            >
              Explore Products
            </a>


            <a
              href="https://wa.me/918830042236"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d4a017] text-white px-6 py-3 rounded-full"
            >
              Order on WhatsApp
            </a>


          </div>


        </div>

      </div>

    </section>
  );
}