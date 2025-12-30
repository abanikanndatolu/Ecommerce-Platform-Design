import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ShoppingBag, Store, Shield, Eye, EyeOff } from 'lucide-react';
import { UserRole } from '../../types';

interface LoginPageProps {
  onLogin: (email: string, password: string, role: UserRole) => void;
  onSwitchToSignup: () => void;
}

export function LoginPage({ onLogin, onSwitchToSignup }: LoginPageProps) {
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPassword, setCustomerPassword] = useState('');
  const [vendorEmail, setVendorEmail] = useState('');
  const [vendorPassword, setVendorPassword] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent, role: UserRole, email: string, password: string) => {
    e.preventDefault();
    onLogin(email, password, role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Antmart
            </h1>
          </div>
          <p className="text-gray-600">Welcome back! Sign in to your account</p>
        </div>

        {/* Login Tabs */}
        <Card className="shadow-2xl border-blue-100">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg">
            <CardTitle className="text-2xl text-center">Sign In</CardTitle>
            <CardDescription className="text-blue-100 text-center">
              Choose your account type to continue
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="customer" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="customer" className="gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">Customer</span>
                </TabsTrigger>
                <TabsTrigger value="vendor" className="gap-2">
                  <Store className="w-4 h-4" />
                  <span className="hidden sm:inline">Vendor</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </TabsTrigger>
              </TabsList>

              {/* Customer Login */}
              <TabsContent value="customer">
                <form onSubmit={(e) => handleSubmit(e, 'customer', customerEmail, customerPassword)}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="customer-email">Email</Label>
                      <Input
                        id="customer-email"
                        type="email"
                        placeholder="customer@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        required
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customer-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="customer-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={customerPassword}
                          onChange={(e) => setCustomerPassword(e.target.value)}
                          required
                          className="border-blue-200 focus:border-blue-500 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-blue-300" />
                        <span className="text-gray-600">Remember me</span>
                      </label>
                      <a href="#" className="text-blue-600 hover:text-blue-800">Forgot password?</a>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg">
                      Sign In as Customer
                    </Button>
                    <p className="text-sm text-gray-600 text-center">
                      Demo: john@example.com / password123
                    </p>
                  </div>
                </form>
              </TabsContent>

              {/* Vendor Login */}
              <TabsContent value="vendor">
                <form onSubmit={(e) => handleSubmit(e, 'vendor', vendorEmail, vendorPassword)}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="vendor-email">Business Email</Label>
                      <Input
                        id="vendor-email"
                        type="email"
                        placeholder="vendor@business.com"
                        value={vendorEmail}
                        onChange={(e) => setVendorEmail(e.target.value)}
                        required
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vendor-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="vendor-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={vendorPassword}
                          onChange={(e) => setVendorPassword(e.target.value)}
                          required
                          className="border-blue-200 focus:border-blue-500 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-blue-300" />
                        <span className="text-gray-600">Remember me</span>
                      </label>
                      <a href="#" className="text-blue-600 hover:text-blue-800">Forgot password?</a>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg">
                      Sign In as Vendor
                    </Button>
                    <p className="text-sm text-gray-600 text-center">
                      Demo: admin@techhub.com / password123
                    </p>
                  </div>
                </form>
              </TabsContent>

              {/* Admin Login */}
              <TabsContent value="admin">
                <form onSubmit={(e) => handleSubmit(e, 'admin', adminEmail, adminPassword)}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@antmart.com"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        required
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="admin-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          required
                          className="border-blue-200 focus:border-blue-500 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-blue-300" />
                        <span className="text-gray-600">Remember me</span>
                      </label>
                      <a href="#" className="text-blue-600 hover:text-blue-800">Forgot password?</a>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg">
                      Sign In as Admin
                    </Button>
                    <p className="text-sm text-gray-600 text-center">
                      Demo: admin@antmart.com / password123
                    </p>
                  </div>
                </form>
              </TabsContent>
            </Tabs>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <button onClick={onSwitchToSignup} className="text-blue-600 hover:text-blue-800">
                  Sign up now
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/80 backdrop-blur rounded-lg p-4 text-center border border-blue-100">
            <ShoppingBag className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm">Shop from trusted vendors</p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-lg p-4 text-center border border-blue-100">
            <Store className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm">Grow your business</p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-lg p-4 text-center border border-blue-100">
            <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm">Secure & reliable</p>
          </div>
        </div>
      </div>
    </div>
  );
}
