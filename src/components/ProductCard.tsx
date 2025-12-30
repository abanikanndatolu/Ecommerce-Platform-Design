import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onProductClick }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-xl border border-blue-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-gray-100 cursor-pointer" onClick={() => onProductClick(product)}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {discountPercentage > 0 && (
          <Badge className="absolute top-3 left-3 bg-red-500 shadow-lg">
            -{discountPercentage}%
          </Badge>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 hover:scale-110">
          <Heart className="w-4 h-4 hover:fill-red-500 hover:text-red-500 transition-colors" />
        </button>
        {product.stock < 20 && product.stock > 0 && (
          <Badge variant="secondary" className="absolute bottom-3 left-3 shadow-md bg-blue-100 text-blue-800">
            Only {product.stock} left
          </Badge>
        )}
      </div>

      <div className="p-4 md:p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{product.vendor.logo}</span>
          <span className="text-xs text-gray-600 truncate">{product.vendor.name}</span>
        </div>

        <h3 
          className="mb-3 line-clamp-2 cursor-pointer hover:text-blue-600 transition-colors min-h-[3rem]"
          onClick={() => onProductClick(product)}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl text-blue-600">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>
        </div>

        <Button 
          className="w-full gap-2 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900" 
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}