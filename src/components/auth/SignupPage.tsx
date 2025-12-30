import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { ShoppingBag, Store, Shield, Eye, EyeOff, Upload } from 'lucide-react';
import { UserRole } from '../../types';

interface SignupPageProps {
  onSignup: (data: any, role: UserRole) => void;
  onSwitchToLogin: () => void;
}

export function SignupPage({ onSignup, onSwitchToLogin }: SignupPageProps) {
  const [showPassword, setShowPassword] = useState(false);

  // Customer form state
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });

  // Vendor form state
  const [vendorData, setVendorData] = useState({
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    description: '',
    taxId: '',
  });

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerData.password !== customerData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    onSignup(customerData, 'customer');
  };

  const handleVendorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (vendorData.password !== vendorData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    onSignup(vendorData, 'vendor');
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
          <p className="text-gray-600">Create your account and start your journey</p>
        </div>

        {/* Signup Tabs */}
        <Card className="shadow-2xl border-blue-100">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg">
            <CardTitle className="text-2xl text-center">Create Account</CardTitle>
            <CardDescription className="text-blue-100 text-center">
              Join Antmart today
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="customer" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="customer" className="gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Customer
                </TabsTrigger>
                <TabsTrigger value="vendor" className="gap-2">
                  <Store className="w-4 h-4" />
                  Vendor
                </TabsTrigger>
              </TabsList>

              {/* Customer Signup */}
              <TabsContent value="customer">
                <form onSubmit={handleCustomerSubmit}>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="customer-name">Full Name *</Label>
                        <Input
                          id="customer-name"
                          type="text"
                          placeholder="John Doe"
                          value={customerData.name}
                          onChange={(e) => setCustomerData({ ...customerData, name: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customer-phone">Phone Number *</Label>
                        <Input
                          id="customer-phone"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={customerData.phone}
                          onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-email">Email Address *</Label>
                      <Input
                        id="customer-email"
                        type="email"
                        placeholder="customer@example.com"
                        value={customerData.email}
                        onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                        required
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="customer-password">Password *</Label>
                        <div className="relative">
                          <Input
                            id="customer-password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Minimum 8 characters"
                            value={customerData.password}
                            onChange={(e) => setCustomerData({ ...customerData, password: e.target.value })}
                            required
                            minLength={8}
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
                      <div className="space-y-2">
                        <Label htmlFor="customer-confirm">Confirm Password *</Label>
                        <Input
                          id="customer-confirm"
                          type="password"
                          placeholder="Re-enter password"
                          value={customerData.confirmPassword}
                          onChange={(e) => setCustomerData({ ...customerData, confirmPassword: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" required className="mt-1 rounded border-blue-300" />
                      <p className="text-sm text-gray-600">
                        I agree to the{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-800">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-800">Privacy Policy</a>
                      </p>
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg">
                      Create Customer Account
                    </Button>
                  </div>
                </form>
              </TabsContent>

              {/* Vendor Signup */}
              <TabsContent value="vendor">
                <form onSubmit={handleVendorSubmit}>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vendor-business">Business Name *</Label>
                        <Input
                          id="vendor-business"
                          type="text"
                          placeholder="Your Business Name"
                          value={vendorData.businessName}
                          onChange={(e) => setVendorData({ ...vendorData, businessName: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vendor-tax">Tax ID / Business Registration *</Label>
                        <Input
                          id="vendor-tax"
                          type="text"
                          placeholder="123-456-7890"
                          value={vendorData.taxId}
                          onChange={(e) => setVendorData({ ...vendorData, taxId: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vendor-email">Business Email *</Label>
                        <Input
                          id="vendor-email"
                          type="email"
                          placeholder="vendor@business.com"
                          value={vendorData.email}
                          onChange={(e) => setVendorData({ ...vendorData, email: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vendor-phone">Business Phone *</Label>
                        <Input
                          id="vendor-phone"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={vendorData.phone}
                          onChange={(e) => setVendorData({ ...vendorData, phone: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vendor-address">Business Address *</Label>
                      <Input
                        id="vendor-address"
                        type="text"
                        placeholder="123 Business St, City, Country"
                        value={vendorData.address}
                        onChange={(e) => setVendorData({ ...vendorData, address: e.target.value })}
                        required
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vendor-description">Business Description *</Label>
                      <Textarea
                        id="vendor-description"
                        placeholder="Tell us about your business..."
                        value={vendorData.description}
                        onChange={(e) => setVendorData({ ...vendorData, description: e.target.value })}
                        required
                        rows={3}
                        className="border-blue-200 focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vendor-logo">Business Logo</Label>
                      <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                        <input type="file" className="hidden" accept="image/*" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vendor-password">Password *</Label>
                        <div className="relative">
                          <Input
                            id="vendor-password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Minimum 8 characters"
                            value={vendorData.password}
                            onChange={(e) => setVendorData({ ...vendorData, password: e.target.value })}
                            required
                            minLength={8}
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
                      <div className="space-y-2">
                        <Label htmlFor="vendor-confirm">Confirm Password *</Label>
                        <Input
                          id="vendor-confirm"
                          type="password"
                          placeholder="Re-enter password"
                          value={vendorData.confirmPassword}
                          onChange={(e) => setVendorData({ ...vendorData, confirmPassword: e.target.value })}
                          required
                          className="border-blue-200 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" required className="mt-1 rounded border-blue-300" />
                      <p className="text-sm text-gray-600">
                        I agree to the{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-800">Vendor Terms</a>,{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-800">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-blue-600 hover:text-blue-800">Privacy Policy</a>
                      </p>
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg">
                      Create Vendor Account
                    </Button>

                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <p className="text-sm text-blue-800">
                        <strong>Note:</strong> Your vendor account will be reviewed by our team. 
                        You'll receive a notification once approved (usually within 24-48 hours).
                      </p>
                    </div>
                  </div>
                </form>
              </TabsContent>
            </Tabs>

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <button onClick={onSwitchToLogin} className="text-blue-600 hover:text-blue-800">
                  Sign in
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
