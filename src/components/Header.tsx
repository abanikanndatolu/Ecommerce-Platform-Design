import { ShoppingCart, Search, Menu, User, Heart, Store, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { UserRole } from '../types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  currentView: string;
  onViewChange: (view: string) => void;
  userRole: UserRole;
  userName: string;
  onMobileMenuClick?: () => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
}

export function Header({ 
  cartItemCount, 
  onCartClick, 
  searchQuery, 
  onSearchChange,
  currentView,
  onViewChange,
  userRole,
  userName,
  onMobileMenuClick,
  onProfileClick,
  onLogout,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar - Hidden on mobile */}
        <div className="hidden md:flex items-center justify-between py-2 border-b">
          <div className="flex items-center gap-6">
            <span className="text-sm text-gray-600">Welcome to Antmart - Your Trusted Marketplace</span>
            {userRole === 'customer' && (
              <button 
                onClick={() => onViewChange('marketplace')}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Become a Vendor
              </button>
            )}
          </div>
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span className="hidden lg:inline">{userName}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onViewChange('marketplace')}>
                  <Store className="w-4 h-4 mr-2" />
                  Marketplace
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onViewChange('dashboard')}>
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onProfileClick}>
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-red-600">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-3 md:py-4 gap-4">
          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={onMobileMenuClick}
          >
            <Menu className="w-6 h-6" />
          </Button>

          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onViewChange('marketplace')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Store className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl md:text-2xl bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Antmart
            </h1>
          </div>

          {/* Search bar - Hidden on mobile when not in marketplace */}
          {currentView === 'marketplace' && (
            <div className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search products, vendors..."
                  className="pl-10 pr-4 py-6 border-blue-200 focus:border-blue-500"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {currentView === 'marketplace' && (
              <>
                <Button variant="ghost" size="icon" className="relative hidden sm:flex hover:bg-blue-50">
                  <Heart className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                </Button>
                <Button variant="ghost" size="icon" className="relative hover:bg-blue-50" onClick={onCartClick}>
                  <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-blue-600">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </>
            )}
            <Button
              variant={currentView === 'dashboard' ? 'default' : 'outline'}
              size="icon"
              onClick={() => onViewChange('dashboard')}
              className={currentView === 'dashboard' ? 'hidden md:flex bg-gradient-to-r from-blue-600 to-blue-800' : 'hidden md:flex border-blue-600 text-blue-600 hover:bg-blue-50'}
            >
              <LayoutDashboard className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation - Only show in marketplace view */}
        {currentView === 'marketplace' && (
          <>
            {/* Mobile search */}
            <div className="md:hidden pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="pl-9 pr-4 border-blue-200 focus:border-blue-500"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            </div>

            {/* Navigation tabs */}
            <nav className="flex items-center gap-2 md:gap-6 py-3 overflow-x-auto scrollbar-hide">
              <a href="#" className="px-3 py-2 hover:text-blue-600 whitespace-nowrap text-sm md:text-base transition-colors">
                Today's Deals
              </a>
              <a href="#" className="px-3 py-2 hover:text-blue-600 whitespace-nowrap text-sm md:text-base transition-colors">
                Trending
              </a>
              <a href="#" className="px-3 py-2 hover:text-blue-600 whitespace-nowrap text-sm md:text-base transition-colors">
                New Arrivals
              </a>
              <a href="#" className="px-3 py-2 hover:text-blue-600 whitespace-nowrap text-sm md:text-base transition-colors">
                Best Sellers
              </a>
              <a href="#" className="px-3 py-2 hover:text-blue-600 whitespace-nowrap text-sm md:text-base transition-colors">
                Vendors
              </a>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}