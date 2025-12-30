import { Store, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Separator } from './ui/separator';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16 border-t border-gray-800">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-white bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Antmart</span>
            </div>
            <p className="text-sm mb-4">
              Your trusted multivendor marketplace for quality products from verified sellers worldwide.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-blue-400 transition-colors p-2 hover:bg-gray-800 rounded-full">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors p-2 hover:bg-gray-800 rounded-full">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors p-2 hover:bg-gray-800 rounded-full">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors p-2 hover:bg-gray-800 rounded-full">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Contact</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">FAQs</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Shipping Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Returns</a></li>
            </ul>
          </div>

          {/* For Vendors */}
          <div>
            <h4 className="text-white mb-4">For Vendors</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Become a Vendor</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Vendor Dashboard</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Seller Resources</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Commission Rates</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Success Stories</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Track Order</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">My Account</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Wishlist</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors hover:pl-2 inline-block">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2025 Antmart. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}