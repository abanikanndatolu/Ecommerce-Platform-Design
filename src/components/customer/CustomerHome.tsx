import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { 
  Zap, 
  TrendingUp, 
  Award, 
  Clock,
  ArrowRight,
  Percent,
  Gift,
  ShoppingBag,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CustomerHomeProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  onCategoryClick: (category: string) => void;
}

export function CustomerHome({ products, onAddToCart, onProductClick, onCategoryClick }: CustomerHomeProps) {
  const [flashSaleTimeLeft, setFlashSaleTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const banners = [
    {
      title: 'Summer Sale is Here!',
      subtitle: 'Up to 70% off on selected items',
      cta: 'Shop Now',
      bg: 'from-blue-600 to-blue-800',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200'
    },
    {
      title: 'New Arrivals',
      subtitle: 'Check out the latest trends',
      cta: 'Explore',
      bg: 'from-indigo-600 to-purple-600',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200'
    },
    {
      title: 'Electronics Mega Sale',
      subtitle: 'Best deals on gadgets & devices',
      cta: 'Get Deals',
      bg: 'from-cyan-600 to-blue-600',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200'
    }
  ];

  const flashSaleProducts = products.filter(p => p.originalPrice).slice(0, 6);
  const newArrivals = products.slice(0, 8);
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Hero Banner Carousel */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="relative h-[300px] md:h-[500px]">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentBannerIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${banner.bg} opacity-90`} />
              <ImageWithFallback
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative h-full container mx-auto px-4 flex items-center">
                <div className="max-w-2xl text-white">
                  <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
                    Limited Time Offer
                  </Badge>
                  <h1 className="text-3xl md:text-5xl lg:text-6xl mb-4">{banner.title}</h1>
                  <p className="text-lg md:text-xl mb-6 text-blue-50">{banner.subtitle}</p>
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl">
                    {banner.cta}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
          onClick={prevBanner}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
          onClick={nextBanner}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentBannerIndex ? 'bg-white w-8' : 'bg-white/50'
              }`}
              onClick={() => setCurrentBannerIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Quick Access Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {[
          { icon: '💻', name: 'Electronics', color: 'from-blue-500 to-blue-600' },
          { icon: '👔', name: 'Fashion', color: 'from-purple-500 to-purple-600' },
          { icon: '🏡', name: 'Home & Living', color: 'from-green-500 to-green-600' },
          { icon: '⚽', name: 'Sports', color: 'from-orange-500 to-orange-600' },
          { icon: '📚', name: 'Books', color: 'from-pink-500 to-pink-600' },
          { icon: '💄', name: 'Beauty', color: 'from-red-500 to-red-600' },
        ].map((cat) => (
          <Card 
            key={cat.name} 
            className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-transparent hover:border-blue-500"
            onClick={() => onCategoryClick(cat.name)}
          >
            <CardContent className="p-6 text-center">
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl shadow-lg`}>
                {cat.icon}
              </div>
              <p className="text-sm">{cat.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Flash Sale Section */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white">Flash Sale</h2>
              <p className="text-orange-100">Limited time offers</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[60px] text-center">
              <div className="text-2xl">{String(flashSaleTimeLeft.hours).padStart(2, '0')}</div>
              <div className="text-xs text-orange-100">Hours</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[60px] text-center">
              <div className="text-2xl">{String(flashSaleTimeLeft.minutes).padStart(2, '0')}</div>
              <div className="text-xs text-orange-100">Minutes</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[60px] text-center">
              <div className="text-2xl">{String(flashSaleTimeLeft.seconds).padStart(2, '0')}</div>
              <div className="text-xs text-orange-100">Seconds</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl p-4 group hover:shadow-xl transition-all">
              <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gray-100 cursor-pointer" onClick={() => onProductClick(product)}>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-900 text-sm mb-2 line-clamp-2 h-10">{product.name}</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-red-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                onClick={() => onAddToCart(product)}
              >
                Buy Now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Promotional Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow overflow-hidden group cursor-pointer">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
            <Percent className="w-12 h-12 mb-3 relative z-10" />
            <h3 className="mb-2 text-white relative z-10">Big Discounts</h3>
            <p className="text-blue-100 text-sm mb-4 relative z-10">Save up to 50% on selected items</p>
            <Button variant="secondary" size="sm" className="relative z-10">
              Shop Deals
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow overflow-hidden group cursor-pointer">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
            <Gift className="w-12 h-12 mb-3 relative z-10" />
            <h3 className="mb-2 text-white relative z-10">Free Shipping</h3>
            <p className="text-purple-100 text-sm mb-4 relative z-10">On orders over $50</p>
            <Button variant="secondary" size="sm" className="relative z-10">
              Learn More
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow overflow-hidden group cursor-pointer">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
            <Award className="w-12 h-12 mb-3 relative z-10" />
            <h3 className="mb-2 text-white relative z-10">Verified Sellers</h3>
            <p className="text-green-100 text-sm mb-4 relative z-10">Shop with confidence</p>
            <Button variant="secondary" size="sm" className="relative z-10">
              Explore
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* New Arrivals */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="mb-1">New Arrivals</h2>
            <p className="text-gray-600">Fresh products just for you</p>
          </div>
          <Button variant="outline" className="gap-2">
            View All
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      </div>

      {/* Top Rated Products */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h2 className="mb-1">Top Rated</h2>
              <p className="text-gray-600">Customer favorites</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRated.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      </div>

      {/* Features Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-2 hover:border-blue-500 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="mb-1">Easy Returns</h4>
            <p className="text-sm text-gray-600">30-day policy</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-blue-500 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="mb-1">Authentic</h4>
            <p className="text-sm text-gray-600">100% genuine</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-blue-500 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="mb-1">Fast Delivery</h4>
            <p className="text-sm text-gray-600">2-3 day shipping</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-blue-500 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Percent className="w-6 h-6 text-orange-600" />
            </div>
            <h4 className="mb-1">Best Prices</h4>
            <p className="text-sm text-gray-600">Price match</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
