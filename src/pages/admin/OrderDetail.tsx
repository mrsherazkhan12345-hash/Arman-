import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'motion/react';
import { ArrowLeft, User, Phone, MapPin, Package, Clock, CheckCircle, XCircle, Calendar, Hash } from 'lucide-react';
import { cn } from '../../lib/utils';

export function OrderDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        const docRef = doc(db, 'orders', orderId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setOrder({ id: docSnap.id, ...docSnap.data() });
        } else {
          navigate('/admin/manage-orders');
        }
      } catch (error) {
        console.error('Error fetching order details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId, navigate]);

  const handleStatusUpdate = async (newStatus: string) => {
    if (!orderId) return;
    setUpdating(true);
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
      setOrder((prev: any) => ({ ...prev, status: newStatus }));
    } catch (error) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <button
          onClick={() => navigate('/admin/manage-orders')}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </button>

        <div className="flex flex-wrap gap-3">
          {['pending', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              disabled={updating || order.status === status}
              onClick={() => handleStatusUpdate(status)}
              className={cn(
                "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95 disabled:opacity-50",
                order.status === status 
                  ? "bg-black text-white" 
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100"
              )}
            >
              Mark {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Details */}
        <div className="md:col-span-2 space-y-8">
          {/* Order Summary Card */}
          <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-10">
              <div className={cn(
                "p-4 rounded-2xl",
                order.status === 'pending' && "bg-orange-50 text-orange-600",
                order.status === 'completed' && "bg-green-50 text-green-600",
                order.status === 'cancelled' && "bg-red-50 text-red-600"
              )}>
                {order.status === 'pending' && <Clock className="w-6 h-6" />}
                {order.status === 'completed' && <CheckCircle className="w-6 h-6" />}
                {order.status === 'cancelled' && <XCircle className="w-6 h-6" />}
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tighter">Order #{order.id.slice(0, 8)}</h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Status: <span className="text-orange-600">{order.status}</span>
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-gray-50 rounded-xl text-gray-400">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Product Details</p>
                   <h3 className="text-lg font-black uppercase tracking-tight text-gray-900">{order.productName}</h3>
                   <p className="text-xs text-gray-500 uppercase tracking-widest font-medium mt-1">ID: {order.productId}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-3 bg-gray-50 rounded-xl text-gray-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Order Placed On</p>
                   <h3 className="text-lg font-bold text-gray-900">
                    {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleString() : 'Just now'}
                   </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Logistics Note */}
          <div className="bg-orange-600 p-10 rounded-[40px] text-white">
            <h3 className="text-xl font-black uppercase tracking-tight mb-4 leading-tight">Fast Fulfillment Recommended</h3>
            <p className="text-sm font-medium opacity-80 uppercase tracking-widest leading-relaxed">
              This order was placed via Quick-Order. Please contact the customer at {order.customerPhone} to verify address details before shipping.
            </p>
          </div>
        </div>

        {/* Customer Sidebar */}
        <div className="space-y-8">
           <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">Customer Data</h3>
             
             <div className="space-y-10">
                <div className="flex items-start gap-4">
                  <User className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Name</p>
                    <p className="font-bold text-gray-900 uppercase tracking-tight">{order.customerName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Contact</p>
                    <p className="font-bold text-gray-900">{order.customerPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Delivery Address</p>
                    <p className="text-xs font-semibold text-gray-700 leading-relaxed uppercase tracking-tight">
                      {order.customerAddress}
                    </p>
                  </div>
                </div>
             </div>
           </div>

           <div className="bg-gray-900 p-10 rounded-[40px] text-white">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Hash className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-2">Internal Note</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                Remember to update order status to "Completed" once the shipping carrier confirms delivery to the customer address.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
