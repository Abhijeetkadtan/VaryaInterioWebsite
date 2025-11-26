export default function Featured() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Section Title */}
        <h2 className="text-4xl font-semibold text-gray-900 tracking-wide">
          Trending Interior Picks
        </h2>
        <p className="text-gray-600 mt-3">
          Curated furniture pieces to elevate your space.
        </p>

        {/* Product Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Card 1 */}
          <div className="group">
            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1615873968403-89e6c02a4b33?auto=format&fit=crop&w=1500&q=80"
                alt="Sofa"
                className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-700"
              />
            </div>
            <h3 className="text-lg font-semibold mt-4">Modern Velvet Sofa</h3>
            <p className="text-gray-500">$499.00</p>
          </div>

          {/* Card 2 */}
          <div className="group">
            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=80"
                alt="Chair"
                className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-700"
              />
            </div>
            <h3 className="text-lg font-semibold mt-4">Scandinavian Lounge Chair</h3>
            <p className="text-gray-500">$299.00</p>
          </div>

          {/* Card 3 */}
          <div className="group">
            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1567016676408-0226e4d0c1f4?auto=format&fit=crop&w=1500&q=80"
                alt="Lamp"
                className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-700"
              />
            </div>
            <h3 className="text-lg font-semibold mt-4">Minimalist Floor Lamp</h3>
            <p className="text-gray-500">$149.00</p>
          </div>

        </div>
      </div>
    </section>
  );
}
