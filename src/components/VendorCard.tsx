import { Star, Store } from 'lucide-react';
import { Vendor } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  return (
    <div className="bg-white rounded-xl border p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-4xl">{vendor.logo}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3>{vendor.name}</h3>
            <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
              Verified
            </Badge>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{vendor.rating}</span>
            </div>
            <span className="text-sm text-gray-500">
              ({vendor.totalReviews} reviews)
            </span>
          </div>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {vendor.description}
      </p>
      
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span>Member since {new Date(vendor.joinedDate).getFullYear()}</span>
      </div>
      
      <Button variant="outline" className="w-full gap-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600 transition-colors">
        <Store className="w-4 h-4" />
        View Store
      </Button>
    </div>
  );
}