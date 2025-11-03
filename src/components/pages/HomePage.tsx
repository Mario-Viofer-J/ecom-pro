import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { ProductCard } from '../ProductCard';
import { CategoryCard } from '../CategoryCard';
import { products } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ChevronLeft, ChevronRight, Flame, ArrowRight } from 'lucide-react';
import { DiscountBanner } from '../DiscountBanner';
import { motion, AnimatePresence } from 'motion/react';

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = products.slice(0, 8);
  
  const categories = [
    { 
      name: 'Men', 
      image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjIxNTc1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Men').length
    },
    { 
      name: 'Women', 
      image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbnMlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjIxNTc1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Women').length
    },
    { 
      name: 'Electronics', 
      image: 'https://images.unsplash.com/photo-1717295248494-937c3a5655b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzYyMDQzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Electronics').length
    },
    { 
      name: 'Accessories', 
      image: 'https://images.unsplash.com/photo-1580139706250-bf6c93772b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd2F0Y2h8ZW58MXx8fHwxNzYyMDkwMDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Accessories').length
    },
    { 
      name: 'Sports', 
      image: 'https://images.unsplash.com/photo-1602211844066-d3bb556e983b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYyMDc1NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Sports').length
    },
    { 
      name: 'Beauty', 
      image: 'https://images.unsplash.com/photo-1602260395251-0fe691861b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzYyMTE4NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Beauty').length
    },
    { 
      name: 'Home', 
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzYyMDk4OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Home').length
    },
    { 
      name: 'Kids', 
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwdG95c3xlbnwxfHx8fDE3NjIwNjk2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Kids').length
    }
  ];

  const heroSlides = [
    {
      title: "DISCOVER YOUR PERFECT STYLE",
      description: "ShopHub is your ultimate destination for everything you love. From fashion to electronics, find quality products that match your lifestyle.",
      image: "https://images.unsplash.com/photo-1758520388383-55023490a258?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMGxpZmVzdHlsZSUyMGZhc2hpb258ZW58MXx8fHwxNzYyMTU5NDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      buttonText: "Shop Now"
    },
    {
      title: "QUALITY MEETS AFFORDABILITY",
      description: "Explore thousands of premium products across all categories. From trending fashion to cutting-edge tech, we have it all.",
      image: "https://images.unsplash.com/photo-1586652171272-8f18c34f79af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MjA3OTQ1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      buttonText: "Explore Collection"
    },
    {
      title: "SHOP SMART, LIVE BETTER",
      description: "Experience the joy of hassle-free shopping. Get incredible deals on top brands and trending products delivered to your door.",
      image: "https://images.unsplash.com/photo-1760564877804-5012c55dec9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMGJhZ3N8ZW58MXx8fHwxNzYyMTU5NDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      buttonText: "Shop New Arrivals"
    }
  ];

  const hotSearchProducts = [
    {
      name: products[0].name,
      price: products[0].price,
      image: products[0].image
    },
    {
      name: products[1].name,
      price: products[1].price,
      image: products[1].image
    },
    {
      name: products[2].name,
      price: products[2].price,
      image: products[2].image
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div>
      {/* Discount Banner */}
      <DiscountBanner />

      {/* Hero Section with Slider */}
      <section className="relative bg-gradient-to-br from-[#2767fa] via-[#1a4db8] to-[#0d2f7a] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white z-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h1 className="text-5xl lg:text-6xl mb-6 leading-tight uppercase italic" style={{ fontFamily: 'Georgia, serif' }}>
                    {heroSlides[currentSlide].title}
                  </h1>
                  <p className="text-lg mb-8 text-white/90 max-w-lg">
                    {heroSlides[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
              
              <Link to="/products">
                <Button className="bg-white text-[#2767fa] hover:bg-gray-100 rounded-full px-8 py-6 shadow-lg hover:scale-105 transition-transform">
                  {heroSlides[currentSlide].buttonText}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              {/* Slide Indicators */}
              <div className="flex gap-3 mt-12">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-1 rounded-full transition-all ${
                      index === currentSlide ? 'w-12 bg-white' : 'w-8 bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Right Image */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10"
                >
                  <ImageWithFallback
                    src={heroSlides[currentSlide].image}
                    alt="Featured product"
                    className="w-full h-[500px] lg:h-[600px] object-contain drop-shadow-2xl rounded-3xl"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Circular Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
                className="absolute top-10 right-0 lg:right-10 z-20"
              >
                <div className="relative w-24 h-24 lg:w-28 lg:h-28">
                  <div className="absolute inset-0 rounded-full bg-white shadow-2xl flex items-center justify-center animate-spin-slow">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <path
                        id="curve"
                        fill="transparent"
                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      />
                      <text className="text-[5px]">
                        <textPath href="#curve" startOffset="0%">
                          SHOP NOW • GREAT DEALS • SHOP NOW • GREAT DEALS •
                        </textPath>
                      </text>
                    </svg>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-[#2767fa]" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation Arrows - positioned farther from content */}
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="absolute -left-6 lg:left-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-colors z-30"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="absolute -right-6 lg:right-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-colors z-30"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Hot Search Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Hot Search Label */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-black text-white rounded-2xl p-6 flex items-center justify-center"
            >
              <Flame className="w-6 h-6 mr-2 text-orange-500 animate-pulse" />
              <span className="uppercase tracking-wider">Hot Search</span>
            </motion.div>

            {/* Product Cards */}
            {hotSearchProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to="/products" className="group block">
                  <div className="bg-white rounded-2xl p-4 hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-3">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="mb-1">{product.name}</h3>
                    <p className="text-gray-600">${product.price}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="mb-2">Featured Products</h2>
            <p className="text-gray-600">Discover our best-selling items</p>
          </div>
          <Link to="/products">
            <Button variant="outline" className="hover:scale-105 transition-transform">View All</Button>
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                rating={product.rating}
                reviews={product.reviews}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="mb-2">Shop by Category</h2>
            <p className="text-gray-600">Explore our wide range of categories</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CategoryCard
                  name={category.name}
                  image={category.image}
                  itemCount={category.itemCount}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#2767fa] to-[#1a4db8] rounded-2xl p-12 text-center text-white"
        >
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4"
          >
            Special Offer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6 text-lg"
          >
            Get 20% off on your first order. Use code: <span className="px-3 py-1 bg-white/20 rounded">FIRST20</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/products">
              <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
                Start Shopping
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
