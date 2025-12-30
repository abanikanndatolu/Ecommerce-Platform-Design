import { Package, ShoppingBag, Heart, Clock, Star, MapPin } from 'lucide-react';
import { StatCard } from './StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Order } from '../../types';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CustomerDashboardProps {
  orders: Order[];
  userName: string;
}

export function CustomerDashboard({ orders, userName }: CustomerDashboardProps) {
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  const activeOrders = orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.status));
  
  const getStatusColor = (status: Order['status']) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status];
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6 md:p-8 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="mb-2">Welcome back, {userName}!</h1>
          <p className="text-blue-100">Track your orders and manage your account</p>
        </div>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={ShoppingBag}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-100"
        />
        <StatCard
          title="Active Orders"
          value={activeOrders.length}
          icon={Clock}
          iconColor="text-orange-600"
          iconBgColor="bg-orange-100"
        />
        <StatCard
          title="Total Spent"
          value={`$${totalSpent.toFixed(2)}`}
          icon={Package}
          iconColor="text-green-600"
          iconBgColor="bg-green-100"
        />
        <StatCard
          title="Wishlist Items"
          value={12}
          icon={Heart}
          iconColor="text-pink-600"
          iconBgColor="bg-pink-100"
        />
      </div>

      {/* Orders Section */}
      <Card>
        <CardHeader>
          <CardTitle>My Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full justify-start mb-4 flex-wrap h-auto">
              <TabsTrigger value="all">All Orders</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="delivered">Delivered</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No orders yet</p>
                  <p className="text-sm text-gray-500">Start shopping to see your orders here</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h4>Order {order.id}</h4>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          Placed on {new Date(order.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-2">
                        <p className="text-xl">${order.total.toFixed(2)}</p>
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                            <ImageWithFallback
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="truncate mb-1">{item.product.name}</p>
                            <p className="text-sm text-gray-600">
                              Qty: {item.quantity} × ${item.product.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.status === 'delivered' && (
                      <div className="mt-4 pt-4 border-t">
                        <Button variant="outline" size="sm" className="gap-2">
                          <Star className="w-4 h-4" />
                          Rate Products
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="active">
              {activeOrders.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">No active orders</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeOrders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4>Order {order.id}</h4>
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        </div>
                        <p className="text-xl">${order.total.toFixed(2)}</p>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2">
                        <MapPin className="w-4 h-4" />
                        Track Order
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="delivered">
              <div className="text-center py-12">
                <p className="text-gray-600">No delivered orders</p>
              </div>
            </TabsContent>

            <TabsContent value="cancelled">
              <div className="text-center py-12">
                <p className="text-gray-600">No cancelled orders</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Heart className="w-8 h-8 text-pink-600 mx-auto mb-3" />
            <h4 className="mb-1">My Wishlist</h4>
            <p className="text-sm text-gray-600">12 items saved</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="mb-1">Addresses</h4>
            <p className="text-sm text-gray-600">Manage shipping addresses</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
            <h4 className="mb-1">Reviews</h4>
            <p className="text-sm text-gray-600">Your product reviews</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}