import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, Plus, Check, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function AddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'shoes',
    description: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'products'), {
        ...formData,
        price: parseFloat(formData.price),
        createdAt: serverTimestamp()
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/admin/manage-products');
      }, 2000);
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-10 md:p-16">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-2">Inventory Entry</h1>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Add a new premium item to your collection</p>
            </div>
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
              <Plus className="w-8 h-8" />
            </div>
          </div>

          {success ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-20 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Product Listed Successfully</h2>
              <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Redirecting to inventory...</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Left Side: Inputs */}
                <div className="space-y-8">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Product Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Vintage Leather Boots"
                      className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-bold uppercase tracking-tight"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Price (USD)</label>
                    <input
                      required
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="99.99"
                      className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-bold uppercase tracking-widest text-xs appearance-none"
                    >
                      <option value="shoes">Shoes</option>
                      <option value="bags">Bags</option>
                      <option value="watches">Watches</option>
                      <option value="clothing">Clothing</option>
                    </select>
                  </div>
                </div>

                {/* Right Side: Image/Preview */}
                <div className="space-y-8">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Product Image (URL)</label>
                    <input
                      required
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden flex items-center justify-center border-2 border-dashed border-gray-100 relative group">
                    {formData.imageUrl ? (
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-8">
                        <ImageIcon className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Image Preview</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Short Description</label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the product details, materials, and fit..."
                  className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-medium resize-none"
                />
              </div>

              <div className="pt-6">
                <button
                  disabled={loading}
                  className="w-full py-6 bg-black text-white rounded-2xl font-black uppercase tracking-[0.4em] hover:bg-orange-600 transition-all transform active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Processing Registry...' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      
      <div className="mt-8 flex items-center gap-2 p-6 bg-orange-50 text-orange-700 rounded-2xl">
        <AlertCircle className="w-5 h-5 flex-shrink-0" />
        <p className="text-xs font-bold uppercase tracking-wide">Tip: Use high-quality Unsplash URLs for the best visual appeal on the store page.</p>
      </div>
    </div>
  );
}
