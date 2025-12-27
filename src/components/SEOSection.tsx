const SEOSection = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Why Choose LensHub for Your Photography Needs
            </h2>
            <div className="prose prose-lg text-slate-600">
              <p className="mb-4">
                At LensHub, we understand that photography is more than just capturing images—it's about preserving memories,
                telling stories, and expressing creativity. Our curated selection of professional cameras, lenses, and accessories
                represents the pinnacle of photographic technology, sourced from the world's most trusted manufacturers.
              </p>
              <p className="mb-4">
                Whether you're a seasoned professional photographer looking for cutting-edge equipment or an enthusiastic beginner
                taking your first steps into the world of photography, we provide expert guidance every step of the way. Our team
                consists of passionate photographers who personally test and evaluate every product we offer, ensuring you receive
                only the highest quality gear.
              </p>
              <p>
                With competitive pricing, fast shipping, and unparalleled customer support, LensHub has become the preferred
                destination for photographers across the country. Join thousands of satisfied customers who trust us to deliver
                excellence in every frame. Experience the difference that professional-grade equipment and expert service can make
                in your photographic journey.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional photographer with camera equipment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="bg-slate-900 text-white p-4 rounded-lg">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">10K+</div>
                  <div className="text-slate-600 text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOSection;
