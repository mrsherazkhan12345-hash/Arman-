import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { About } from './pages/About';
import { Profile } from './pages/Profile';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';
import { ProductDetail } from './pages/ProductDetail';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AddProduct } from './pages/admin/AddProduct';
import { ManageProducts } from './pages/admin/ManageProducts';
import { ManageOrders } from './pages/admin/ManageOrders';
import { OrderDetail } from './pages/admin/OrderDetail';
import { Settings } from './pages/admin/Settings';
import { AdminLogin } from './pages/admin/AdminLogin';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-white text-gray-900 font-sans">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/categories/:category" element={<Categories />} />
                <Route path="/about" element={<About />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/product/:productId" element={<ProductDetail />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="add-product" element={<AddProduct />} />
                  <Route path="manage-products" element={<ManageProducts />} />
                  <Route path="manage-orders" element={<ManageOrders />} />
                  <Route path="orders/:orderId" element={<OrderDetail />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
