import { X, Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Store } from 'lucide-react';
import { Product } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, onClose, onAddToCart }: ProductDetailProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full my-8 shadow-2xl">
        <div className="sticky top-0 bg-white border-b px-4 md:px-6 py-4 flex items-center justify-between z-10 rounded-t-2xl">
          <h2 className="text-lg md:text-xl">Product Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-gray-100">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 md:p-6">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8">
            {/* Product Image */}
            <div>
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4 shadow-md">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {product.tags && (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-sm py-1">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <Badge className="mb-3 bg-gradient-to-r from-blue-600 to-purple-600">{product.category}</Badge>
                <h1 className="mb-4 text-2xl md:text-3xl">{product.name}</h1>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm md:text-base">{product.rating} ({product.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3 mb-6">
                  <span className="text-3xl md:text-4xl text-blue-600">${product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                      <Badge className="bg-red-500 text-sm md:text-base py-1">
                        Save {discountPercentage}%
                      </Badge>
                    </>
                  )}
                </div>

                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  {product.description}
                </p>

                {/* Vendor Info */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{product.vendor.logo}</span>
                    <div>
                      <p className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm md:text-base">{product.vendor.name}</span>
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                          Verified
                        </Badge>
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{product.vendor.rating}</span>
                        <span>•</span>
                        <span>{product.vendor.totalReviews} reviews</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {product.vendor.description}
                  </p>
                </div>

                {/* Stock Status */}
                <div className="mb-6">
                  {product.stock > 0 ? (
                    <p className="text-green-600 flex items-center gap-2 text-sm md:text-base">
                      <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                      In Stock ({product.stock} available)
                    </p>
                  ) : (
                    <p className="text-red-600 flex items-center gap-2 text-sm md:text-base">
                      <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                      Out of Stock
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <Button 
                    className="flex-1 gap-2 shadow-lg hover:shadow-xl" 
                    size="lg"
                    onClick={() => onAddToCart(product)}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="lg" className="sm:w-auto hover:bg-red-50 hover:text-red-600 hover:border-red-600">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 gap-3 bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <span>Free shipping on orders over $100</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <RotateCcw className="w-5 h-5 text-blue-600" />
                    <span>30-day return policy</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span>2-year warranty included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info Tabs */}
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start bg-gray-100 p-1 rounded-xl">
              <TabsTrigger value="description" className="rounded-lg">Description</TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-lg">Reviews ({product.reviews})</TabsTrigger>
              <TabsTrigger value="vendor" className="rounded-lg">Vendor Info</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="p-4 bg-gray-50 rounded-xl mt-4">
              <h3 className="mb-3">Product Description</h3>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <p className="text-gray-600">
                This product is brought to you by {product.vendor.name}, a trusted vendor on our platform 
                since {new Date(product.vendor.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}.
              </p>
            </TabsContent>
            
            <TabsContent value="reviews" className="p-4 bg-gray-50 rounded-xl mt-4">
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b bg-white p-4 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">JD</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <span>John Doe</span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Verified Purchase • 2 weeks ago</p>
                    <p className="text-gray-700 text-sm md:text-base">
                      Excellent product! Exactly as described and delivery was fast. Highly recommend this vendor.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pb-4 border-b bg-white p-4 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">SM</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <span>Sarah Miller</span>
                      <div className="flex items-center gap-1">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                        <Star className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Verified Purchase • 1 month ago</p>
                    <p className="text-gray-700 text-sm md:text-base">
                      Great quality for the price. Would buy again.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="vendor" className="p-4 bg-gray-50 rounded-xl mt-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 bg-white p-4 rounded-lg">
                <span className="text-4xl">{product.vendor.logo}</span>
                <div className="flex-1">
                  <h3 className="mb-2">{product.vendor.name}</h3>
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span>{product.vendor.rating} / 5.0</span>
                    </div>
                    <span className="text-gray-600 text-sm md:text-base">
                      {product.vendor.totalReviews} total reviews
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm md:text-base">
                    {product.vendor.description}
                  </p>
                  <p className="text-sm text-gray-500">
                    Member since {new Date(product.vendor.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                  </p>
                  <Button variant="outline" className="mt-4 gap-2 w-full sm:w-auto hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600">
                    <Store className="w-4 h-4" />
                    View All Products from {product.vendor.name}
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}