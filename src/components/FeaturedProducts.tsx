import { Star, ShoppingCart } from 'lucide-react';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Canon EOS R5',
      price: 3899,
      rating: 4.9,
      reviews: 234,
      image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'Sony FE 24-70mm f/2.8',
      price: 2199,
      rating: 4.8,
      reviews: 187,
      image: 'https://images.pexels.com/photos/18916148/pexels-photo-18916148.jpeg?auto=compress&cs=tinysrgb&w=600',
      badge: 'Popular'
    },
    {
      id: 3,
      name: 'Nikon Z9',
      price: 5499,
      rating: 5.0,
      reviews: 156,
      image: 'https://images.pexels.com/photos/3568518/pexels-photo-3568518.jpeg?auto=compress&cs=tinysrgb&w=600',
      badge: 'Pro Choice'
    },
    {
      id: 4,
      name: 'Fujifilm X-T5',
      price: 1699,
      rating: 4.7,
      reviews: 298,
      image: 'https://images.pexels.com/photos/12801438/pexels-photo-12801438.jpeg?auto=compress&cs=tinysrgb&w=600',
      badge: 'New'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured Products
          </h2>
          <p className="text-slate-600 text-lg">
            Handpicked by professionals, loved by photographers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-full z-10">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button className="absolute bottom-3 right-3 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-slate-900 hover:text-white">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center space-x-1 mb-3">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-slate-900">{product.rating}</span>
                  <span className="text-sm text-slate-500">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-slate-900">
                    ${product.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
