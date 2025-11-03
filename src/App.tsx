import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { ProductListingPage } from './components/pages/ProductListingPage';
import { ProductDetailPage } from './components/pages/ProductDetailPage';
import { CartPage } from './components/pages/CartPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { LoginPage } from './components/pages/LoginPage';
import { SignupPage } from './components/pages/SignupPage';
import { UserDashboard } from './components/pages/UserDashboard';
import { CategoriesPage } from './components/pages/CategoriesPage';
import { SellerLoginPage } from './components/pages/SellerLoginPage';
import { SellerSignupPage } from './components/pages/SellerSignupPage';
import { SellerDashboard } from './components/pages/SellerDashboard';
import { Toaster } from './components/ui/sonner';

function Layout() {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith('/seller');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!isSellerRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/preview_page.html" element={<Navigate to="/" replace />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          
          {/* Seller Routes */}
          <Route path="/seller/login" element={<SellerLoginPage />} />
          <Route path="/seller/signup" element={<SellerSignupPage />} />
          <Route path="/seller/dashboard" element={<SellerDashboard />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isSellerRoute && <Footer />}
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Layout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
