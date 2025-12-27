const ProductCategories = () => {
  const categories = [
    {
      title: 'Professional Cameras',
      description: 'High-end DSLR and mirrorless cameras for professionals',
      image: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Premium Lenses',
      description: 'Precision-crafted lenses for every shooting scenario',
      image: 'https://images.pexels.com/photos/279906/pexels-photo-279906.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Essential Accessories',
      description: 'Complete your setup with professional-grade gear',
      image: 'https://images.pexels.com/photos/414781/pexels-photo-414781.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Explore Our Collections
          </h2>
          <p className="text-slate-600 text-lg">
            Everything you need for professional photography
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="aspect-[4/5] relative">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`}></div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2 transform transition-transform group-hover:translate-y-0 translate-y-2">
                    {category.title}
                  </h3>
                  <p className="text-sm opacity-90 mb-4 transform transition-all group-hover:translate-y-0 translate-y-4">
                    {category.description}
                  </p>
                  <button className="self-start bg-white text-slate-900 px-6 py-2 rounded-lg font-semibold text-sm hover:bg-slate-100 transition-colors transform group-hover:translate-y-0 translate-y-6">
                    Browse
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
