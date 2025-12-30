export interface Vendor {
  id: string;
  name: string;
  logo: string;
  rating: number;
  totalReviews: number;
  description: string;
  joinedDate: string;
  status: 'active' | 'pending' | 'suspended';
  totalProducts?: number;
  totalSales?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  vendorId: string;
  vendor: Vendor;
  rating: number;
  reviews: number;
  stock: number;
  tags?: string[];
  status?: 'active' | 'draft' | 'out-of-stock';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  vendorId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'vendor' | 'admin';
  vendorId?: string;
}

export type UserRole = 'customer' | 'vendor' | 'admin';

export interface DashboardStats {
  totalRevenue?: number;
  totalOrders?: number;
  totalProducts?: number;
  totalCustomers?: number;
  totalVendors?: number;
  revenueChange?: number;
  ordersChange?: number;
}
