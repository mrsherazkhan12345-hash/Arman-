import { useEffect, useState } from 'react';
import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Package, TrendingUp, ShoppingBag, Users, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    revenue: 0
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      const productsSnap = await getDocs(collection(db, 'products'));
      const ordersSnap = await getDocs(collection(db, 'orders'));
      const usersSnap = await getDocs(collection(db, 'users'));
      
      const orders = ordersSnap.docs.map(doc => doc.data());
      const totalRevenue = orders.reduce((sum, order) => sum + (order.price || 0), 0);

      setStats({
        products: productsSnap.size,
        orders: ordersSnap.size,
        customers: usersSnap.size,
        revenue: totalRevenue
      });

      const recentQ = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(5));
      const recentSnap = await getDocs(recentQ);
      setRecentOrders(recentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Products', value: stats.products, icon: <Package />, color: 'bg-blue-500' },
    { title: 'Total Orders', value: stats.orders, icon: <ShoppingBag />, color: 'bg-orange-500' },
    { title: 'Customers', value: stats.customers, icon: <Users />, color: 'bg-purple-500' },
    { title: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: <TrendingUp />, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
            <div className={`p-4 rounded-2xl text-white ${card.color}`}>
              {card.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{card.title}</p>
              <p className="text-2xl font-black text-gray-900">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Recent Orders */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-900">Recent Orders</h3>
            <Link to="/admin/manage-orders" className="text-[10px] font-bold uppercase tracking-widest text-orange-600 hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase">Customer</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase text-right">Status</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.length > 0 ? (
                  recentOrders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="text-xs font-bold text-gray-900 uppercase">{order.customerName}</p>
                        <p className="text-[10px] text-gray-400">{order.customerPhone}</p>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          order.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                         <Link to={`/admin/orders/${order.id}`} className="p-2 text-gray-400 hover:text-black transition-colors inline-block">
                            <Eye className="w-4 h-4" />
                         </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-8 py-10 text-center text-gray-400 text-xs font-medium uppercase tracking-widest italic">
                      No orders yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Tips */}
        <div className="space-y-6">
           <div className="bg-black p-10 rounded-3xl text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-black uppercase tracking-tight mb-4">Stock Warning</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6">You have 5 products that are running low on stock. Consider restocking soon to avoid losing sales.</p>
                <button className="px-6 py-3 bg-orange-600 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-orange-700 transition-all">Review Inventory</button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/20 blur-3xl -mr-10 -mt-10" />
           </div>
        </div>
      </div>
    </div>
  );
}
