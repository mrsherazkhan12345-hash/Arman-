import { useEffect } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, PlusCircle, Package, LogOut, Home, ArrowLeft, ShoppingBag, Settings as SettingsIcon } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export function AdminLayout() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate('/admin/login');
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Add Product', path: '/admin/add-product', icon: <PlusCircle className="w-5 h-5" /> },
    { name: 'Manage Products', path: '/admin/manage-products', icon: <Package className="w-5 h-5" /> },
    { name: 'Manage Orders', path: '/admin/manage-orders', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Site Settings', path: '/admin/settings', icon: <SettingsIcon className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-black text-white flex flex-col pt-10 px-6">
        <div className="mb-12 px-4">
          <Link to="/" className="text-xl font-bold tracking-tighter uppercase mb-2 block">
            Quick<span className="text-orange-600">Pick</span>
          </Link>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Admin Control Center</p>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all group",
                location.pathname === item.path
                  ? "bg-orange-600 text-white shadow-xl shadow-orange-600/20"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <span className={cn(
                "transition-colors",
                location.pathname === item.path ? "text-white" : "text-orange-600 group-hover:text-white"
              )}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="py-10 space-y-4">
          <Link
            to="/"
            className="flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <Home className="w-5 h-5 text-gray-600" />
            Back to Site
          </Link>
          <button
            onClick={() => auth.signOut()}
            className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-all text-left"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900">
            {menuItems.find(i => i.path === location.pathname)?.name || 'Admin Panel'}
          </h2>
          <div className="flex items-center gap-4">
             <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Welcome Back,</p>
                <p className="text-xs font-black uppercase text-gray-900">{user?.email?.split('@')[0]}</p>
             </div>
             <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">
                {user?.email?.[0].toUpperCase()}
             </div>
          </div>
        </div>
        
        <div className="p-10">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
