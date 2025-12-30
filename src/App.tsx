import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { CartSidebar } from './components/CartSidebar';
import { CategoryFilter } from './components/CategoryFilter';
import { VendorCard } from './components/VendorCard';
import { CustomerDashboard } from './components/dashboard/CustomerDashboard';
import { VendorDashboard } from './components/dashboard/VendorDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { ProfileManagement } from './components/profile/ProfileManagement';
import { AdBanner, AdGrid } from './components/ads/AdBanner';
import { products, vendors, categories, mockOrders, mockUser, mockVendorUser, mockAdminUser } from './data/mockData';
import { Product, CartItem, UserRole, User } from './types';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { TrendingUp, Zap, Award, Shield, X, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/ui/sheet';

export default function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // App state
  const [currentView, setCurrentView] = useState<'marketplace' | 'dashboard'>('marketplace');
  const [showProfile, setShowProfile] = useState(false);

  // Marketplace state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.vendor.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === null || 
        product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Authentication handlers
  const handleLogin = (email: string, password: string, role: UserRole) => {
    // Mock authentication
    let user: User;
    if (role === 'customer') {
      user = mockUser;
    } else if (role === 'vendor') {
      user = mockVendorUser;
    } else {
      user = mockAdminUser;
    }
    
    setCurrentUser(user);
    setIsAuthenticated(true);
    toast.success(`Welcome back, ${user.name}!`);
  };

  const handleSignup = (data: any, role: UserRole) => {
    // Mock signup
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name || data.businessName,
      email: data.email,
      role: role,
      vendorId: role === 'vendor' ? Date.now().toString() : undefined,
    };
    
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    toast.success(`Account created successfully! Welcome, ${newUser.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentView('marketplace');
    setCartItems([]);
    toast.success('Logged out successfully');
  };

  const handleUpdateProfile = (data: any) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, name: data.name, email: data.email });
    }
  };

  // Cart handlers
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          toast.error('Cannot add more items than available in stock');
          return prev;
        }
        toast.success('Quantity updated in cart');
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      toast.success('Product added to cart');
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    toast.success('Product removed from cart');
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Get vendor-specific data
  const vendorProducts = currentUser?.role === 'vendor' 
    ? products.filter(p => p.vendorId === currentUser.vendorId) 
    : [];
  
  const vendorOrders = currentUser?.role === 'vendor'
    ? mockOrders.filter(o => o.vendorId === currentUser.vendorId)
    : [];

  const currentVendor = currentUser?.role === 'vendor' 
    ? vendors.find(v => v.id === currentUser.vendorId) 
    : vendors[0];

  // Render dashboard based on user role
  const renderDashboard = () => {
    if (!currentUser) return null;
    
    switch (currentUser.role) {
      case 'customer':
        return <CustomerDashboard orders={mockOrders} userName={currentUser.name} />;
      case 'vendor':
        return currentVendor ? (
          <VendorDashboard 
            vendor={currentVendor}
            products={vendorProducts}
            orders={vendorOrders}
          />
        ) : null;
      case 'admin':
        return (
          <AdminDashboard 
            vendors={vendors}
            products={products}
            orders={mockOrders}
          />
        );
      default:
        return null;
    }
  };

  // Show authentication pages if not logged in
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <>
          <Toaster />
          <LoginPage 
            onLogin={handleLogin} 
            onSwitchToSignup={() => setAuthView('signup')} 
          />
        </>
      );
    } else {
      return (
        <>
          <Toaster />
          <SignupPage 
            onSignup={handleSignup} 
            onSwitchToLogin={() => setAuthView('login')} 
          />
        </>
      );
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col">
      <Toaster />
      
      <Header
        cartItemCount={totalCartItems}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentView={currentView}
        onViewChange={setCurrentView}
        userRole={currentUser!.role}
        userName={currentUser!.name}
        onMobileMenuClick={() => setIsMobileMenuOpen(true)}
        onProfileClick={() => setShowProfile(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {currentView === 'dashboard' ? (
          <div className="container mx-auto px-4 py-6 md:py-8">
            {renderDashboard()}
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-12 md:py-20 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>
              <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl">
                  <h1 className="mb-4 text-3xl md:text-4xl lg:text-5xl">Welcome to Antmart</h1>
                  <p className="text-lg md:text-xl mb-8 text-blue-100">
                    Discover amazing products from trusted vendors around the world. 
                    Quality guaranteed, fast shipping, and exceptional customer service.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl">
                      <Zap className="w-5 h-5" />
                      Today's Deals
                    </Button>
                    <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 shadow-lg">
                      Explore Categories
                    </Button>
                  </div>
                </div>
              </div>
              <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
              <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
            </section>

            {/* Ad Banner */}
            <section className="py-8 md:py-12 bg-white">
              <div className="container mx-auto px-4">
                <AdBanner
                  title="🎉 Flash Sale - Up to 70% Off!"
                  description="Limited time offer on electronics, fashion, and more. Don't miss out!"
                  buttonText="Shop Now"
                  gradient="from-blue-600 to-blue-800"
                  onCta={() => toast.success('Redirecting to deals...')}
                />
              </div>
            </section>

            {/* Features */}
            <section className="py-6 md:py-8 bg-gradient-to-r from-blue-50 to-white border-y border-blue-100">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Secure Payment</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Trusted Vendors</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Quality Products</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Fast Shipping</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Ad Grid */}
            <section className="py-8 md:py-12">
              <div className="container mx-auto px-4">
                <AdGrid />
              </div>
            </section>

            {/* Main Content */}
            <section className="py-8 md:py-12">
              <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
                  <div>
                    <h2 className="mb-2 text-blue-900">
                      {selectedCategory ? selectedCategory : 'All Products'}
                    </h2>
                    <p className="text-gray-600">
                      {filteredProducts.length} products available
                    </p>
                  </div>
                  {searchQuery && (
                    <Badge variant="secondary" className="text-sm py-2 px-4 bg-blue-100 text-blue-800">
                      Search results for "{searchQuery}"
                    </Badge>
                  )}
                </div>

                <div className="grid lg:grid-cols-4 gap-6 md:gap-8">
                  {/* Sidebar - Hidden on mobile, show in drawer */}
                  <aside className="hidden lg:block lg:col-span-1">
                    <CategoryFilter
                      selectedCategory={selectedCategory}
                      onCategoryChange={setSelectedCategory}
                    />
                  </aside>

                  {/* Products Grid */}
                  <div className="lg:col-span-3">
                    {filteredProducts.length === 0 ? (
                      <div className="text-center py-12 bg-white rounded-xl border border-blue-100">
                        <ShoppingBag className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                        <p className="text-gray-600 mb-2">No products found</p>
                        <p className="text-sm text-gray-500">
                          Try adjusting your search or filters
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {filteredProducts.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={handleAddToCart}
                            onProductClick={setSelectedProduct}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Vendors */}
            <section className="py-8 md:py-12 bg-white border-t border-blue-100">
              <div className="container mx-auto px-4">
                <h2 className="mb-6 md:mb-8 text-blue-900">Featured Vendors</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {vendors.map((vendor) => (
                    <VendorCard key={vendor.id} vendor={vendor} />
                  ))}
                </div>
              </div>
            </section>

            {/* Categories Banner */}
            <section className="py-8 md:py-12 bg-gradient-to-br from-blue-50 to-white">
              <div className="container mx-auto px-4">
                <h2 className="mb-6 md:mb-8 text-blue-900">Shop by Category</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      className="bg-white border border-blue-100 rounded-xl p-4 md:p-6 hover:shadow-xl hover:border-blue-300 transition-all hover:scale-105 text-center"
                      onClick={() => {
                        setSelectedCategory(category.name);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <div className="text-3xl md:text-4xl mb-3">{category.icon}</div>
                      <p className="mb-1 text-sm md:text-base text-blue-900">{category.name}</p>
                      <p className="text-xs md:text-sm text-gray-500">{category.count} items</p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />

      {/* Mobile Category Filter Drawer */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="w-[280px] sm:w-[320px]">
          <SheetHeader>
            <SheetTitle className="text-blue-900">Categories</SheetTitle>
            <SheetDescription>Browse products by category</SheetDescription>
          </SheetHeader>
          <div className="space-y-2">
            <button
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                selectedCategory === null
                  ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md'
                  : 'hover:bg-blue-50 border border-blue-100'
              }`}
              onClick={() => {
                setSelectedCategory(null);
                setIsMobileMenuOpen(false);
              }}
            >
              All Products
            </button>
            
            {categories.map((category) => (
              <button
                key={category.name}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center justify-between ${
                  selectedCategory === category.name
                    ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md'
                    : 'hover:bg-blue-50 border border-blue-100'
                }`}
                onClick={() => {
                  setSelectedCategory(category.name);
                  setIsMobileMenuOpen(false);
                }}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">{category.icon}</span>
                  <span>{category.name}</span>
                </span>
                <span className={`text-sm ${selectedCategory === category.name ? 'text-white/80' : 'text-gray-500'}`}>
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Profile Management Modal */}
      {showProfile && currentUser && (
        <ProfileManagement
          user={currentUser}
          onUpdateProfile={handleUpdateProfile}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}
