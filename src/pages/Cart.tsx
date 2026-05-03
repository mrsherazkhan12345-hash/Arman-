import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export function Cart() {
  const { cart, removeFromCart, totalPrice, totalItems, addToCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">Your Bag is Empty</h2>
        <p className="text-gray-500 font-medium uppercase tracking-widest text-sm mb-12">Looks like you haven't added anything yet.</p>
        <Link
          to="/categories"
          className="inline-flex items-center gap-3 px-12 py-5 bg-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-orange-600 transition-all transform hover:scale-105 active:scale-95"
        >
          Start Shopping
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-16">Your Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col sm:flex-row items-center gap-8 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="w-32 h-32 flex-shrink-0 bg-gray-50 rounded-2xl overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-1">{item.name}</h3>
                  <p className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-4">Unit Price: ${item.price}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-6">
                    <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-xl">
                      <button 
                        onClick={() => {/* qty decrease logic */}}
                        className="p-1 hover:text-orange-600 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="p-1 hover:text-orange-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="text-center sm:text-right">
                  <p className="text-2xl font-black text-gray-900">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-black text-white p-10 rounded-[40px] sticky top-28 shadow-2xl shadow-orange-950/20">
            <h2 className="text-2xl font-black uppercase tracking-tight mb-8 border-b border-white/10 pb-6">Order Summary</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-center text-sm font-medium uppercase tracking-widest opacity-60">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium uppercase tracking-widest opacity-60">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-lg font-black uppercase tracking-tight">Total</span>
                <span className="text-3xl font-black text-orange-600">${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full py-5 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-[0.3em] hover:bg-orange-700 transition-all transform active:scale-[0.98] shadow-xl shadow-orange-600/30">
              Checkout Now
            </button>
            <p className="mt-6 text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">Secure SSL Encryption • Safe Payment</p>
          </div>
        </div>
      </div>
    </div>
  );
}
