import { useState } from 'react';
import { Camera, Search, ShoppingCart, User, Menu, X } from 'lucide-react';

const Header = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const megaMenuData = {
    Cameras: {
      categories: ['DSLR Cameras', 'Mirrorless Cameras', 'Point & Shoot', 'Film Cameras'],
      brands: ['Canon', 'Nikon', 'Sony', 'Fujifilm'],
      popular: ['Canon EOS R5', 'Sony A7 IV', 'Nikon Z9']
    },
    Lenses: {
      categories: ['Prime Lenses', 'Zoom Lenses', 'Telephoto', 'Wide Angle'],
      brands: ['Canon', 'Sigma', 'Tamron', 'Zeiss'],
      popular: ['50mm f/1.8', '24-70mm f/2.8', '70-200mm f/2.8']
    },
    Accessories: {
      categories: ['Tripods', 'Camera Bags', 'Memory Cards', 'Filters'],
      brands: ['Manfrotto', 'Peak Design', 'SanDisk', 'B+W'],
      popular: ['Carbon Fiber Tripod', 'Camera Backpack', '128GB SD Card']
    },
    Lighting: {
      categories: ['Speedlights', 'LED Panels', 'Studio Strobes', 'Reflectors'],
      brands: ['Godox', 'Profoto', 'Aputure', 'Neewer'],
      popular: ['Godox V1', 'LED Panel 600', 'Softbox Kit']
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Camera className="w-8 h-8 text-slate-800" />
            <span className="text-2xl font-bold text-slate-800">LensHub</span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {Object.keys(megaMenuData).map((menuItem) => (
              <div
                key={menuItem}
                className="relative"
                onMouseEnter={() => setActiveMenu(menuItem)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2">
                  {menuItem}
                </button>

                {activeMenu === menuItem && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-full pt-2 w-screen max-w-4xl">
                    <div className="bg-white shadow-xl rounded-lg p-8 border border-slate-200">
                      <div className="grid grid-cols-3 gap-8">
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-3">Categories</h3>
                          <ul className="space-y-2">
                            {megaMenuData[menuItem as keyof typeof megaMenuData].categories.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-3">Brands</h3>
                          <ul className="space-y-2">
                            {megaMenuData[menuItem as keyof typeof megaMenuData].brands.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-3">Popular</h3>
                          <ul className="space-y-2">
                            {megaMenuData[menuItem as keyof typeof megaMenuData].popular.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Deals
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="text-slate-600 hover:text-slate-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-slate-600 hover:text-slate-900 transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="text-slate-600 hover:text-slate-900 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-slate-800 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="lg:hidden text-slate-600 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200">
          <nav className="px-4 py-4 space-y-2">
            {Object.keys(megaMenuData).map((menuItem) => (
              <a key={menuItem} href="#" className="block text-slate-700 hover:text-slate-900 py-2 font-medium">
                {menuItem}
              </a>
            ))}
            <a href="#" className="block text-slate-700 hover:text-slate-900 py-2 font-medium">
              Deals
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
