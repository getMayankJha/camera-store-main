import Header from './components/Header';
import Hero from './components/Hero';
import ProductCategories from './components/ProductCategories';
import FeaturedProducts from './components/FeaturedProducts';
import SEOSection from './components/SEOSection';
import PromoBanner from './components/PromoBanner';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductCategories />
      <FeaturedProducts />
      <SEOSection />
      <PromoBanner />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
