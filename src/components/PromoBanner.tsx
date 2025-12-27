import { Tag, Truck, Shield } from 'lucide-react';

const PromoBanner = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Special Offer This Month
          </h2>
          <p className="text-slate-300 text-lg">
            Save big on premium photography equipment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col items-center text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className="bg-white/20 p-4 rounded-full mb-4">
              <Tag className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Up to 30% Off</h3>
            <p className="text-slate-300">
              Limited time discounts on selected cameras and lenses
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className="bg-white/20 p-4 rounded-full mb-4">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
            <p className="text-slate-300">
              On all orders over $500 with expedited delivery
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className="bg-white/20 p-4 rounded-full mb-4">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Extended Warranty</h3>
            <p className="text-slate-300">
              Get an extra year of protection on premium products
            </p>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-white text-slate-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-slate-100 transition-colors shadow-xl">
            Shop Deals Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
