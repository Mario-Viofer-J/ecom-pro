import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import { 
  Store, 
  Package, 
  DollarSign, 
  TrendingUp, 
  ShoppingBag, 
  Users,
  Plus,
  BarChart3,
  Settings,
  LogOut
} from 'lucide-react';

export function SellerDashboard() {
  const navigate = useNavigate();
  const [storeName] = useState('My Awesome Store');

  const handleLogout = () => {
    toast.success('Logged out successfully');
    navigate('/seller/login');
  };

  const stats = [
    { label: 'Total Sales', value: '$12,456', icon: DollarSign, change: '+12%', color: 'text-green-600' },
    { label: 'Total Orders', value: '156', icon: ShoppingBag, change: '+8%', color: 'text-blue-600' },
    { label: 'Products Listed', value: '42', icon: Package, change: '+3', color: 'text-purple-600' },
    { label: 'Customers', value: '1,234', icon: Users, change: '+15%', color: 'text-orange-600' },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', product: 'Classic Sneakers', amount: 129.99, status: 'Completed' },
    { id: 'ORD-002', customer: 'Jane Smith', product: 'Running Shoes', amount: 165.00, status: 'Processing' },
    { id: 'ORD-003', customer: 'Mike Johnson', product: 'Sports Jacket', amount: 89.99, status: 'Shipped' },
    { id: 'ORD-004', customer: 'Sarah Williams', product: 'Yoga Mat', amount: 45.00, status: 'Completed' },
  ];

  const products = [
    { id: 1, name: 'Classic Sneakers', price: 129.99, stock: 45, sales: 156 },
    { id: 2, name: 'Running Shoes', price: 165.00, stock: 32, sales: 98 },
    { id: 3, name: 'Sports Jacket', price: 89.99, stock: 28, sales: 76 },
    { id: 4, name: 'Yoga Mat', price: 45.00, stock: 120, sales: 234 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2767fa] to-[#1a4db8] text-white flex items-center justify-center">
                <Store className="w-8 h-8" />
              </div>
              <div>
                <h1 className="mb-1">Seller Dashboard</h1>
                <p className="text-gray-600">{storeName}</p>
              </div>
            </div>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gray-100 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm text-green-600">{stat.change}</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="products">
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>Your store performance this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-[#2767fa]" />
                    <p className="text-gray-600">Sales chart visualization</p>
                    <p className="text-sm text-gray-500 mt-2">Track your revenue and growth over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest orders from your customers</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="mb-1">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer} - {order.product}</p>
                      </div>
                      <div className="text-right">
                        <p className="mb-1">${order.amount.toFixed(2)}</p>
                        <span className={`text-sm px-2 py-1 rounded-full ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Product Management</CardTitle>
                    <CardDescription>Manage your product listings</CardDescription>
                  </div>
                  <Button className="bg-[#2767fa] hover:bg-[#1a4db8]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="mb-1">{product.name}</p>
                        <p className="text-sm text-gray-600">Stock: {product.stock} units</p>
                      </div>
                      <div className="text-right">
                        <p className="mb-1">${product.price.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">{product.sales} sold</p>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Orders</CardTitle>
                <CardDescription>View and manage customer orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="mb-1">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                        <p className="text-sm text-gray-500">{order.product}</p>
                      </div>
                      <div className="text-right space-y-2">
                        <p>${order.amount.toFixed(2)}</p>
                        <span className={`text-sm px-2 py-1 rounded-full ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Store Settings</CardTitle>
                <CardDescription>Manage your store information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" defaultValue={storeName} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="storeEmail">Store Email</Label>
                  <Input id="storeEmail" type="email" defaultValue="seller@example.com" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="storePhone">Phone Number</Label>
                  <Input id="storePhone" type="tel" defaultValue="+1 (555) 000-0000" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="storeAddress">Store Address</Label>
                  <Input id="storeAddress" defaultValue="123 Main Street, City, State 12345" className="mt-1" />
                </div>
                <Button className="bg-[#2767fa] hover:bg-[#1a4db8]" onClick={() => toast.success('Settings updated!')}>
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
