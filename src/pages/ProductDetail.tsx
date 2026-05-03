import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, ShoppingCart, Truck, ShieldCheck, Clock, MessageSquare, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { OrderModal } from '../components/OrderModal';
import { cn } from '../lib/utils';

export function ProductDetail() {
  const { productId } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      if (!productId) return;
      setLoading(true);
      try {
        const productSnap = await getDoc(doc(db, 'products', productId));
        if (productSnap.exists()) {
          setProduct({ id: productSnap.id, ...productSnap.data() });
        }

        const reviewsQ = query(
          collection(db, 'reviews'),
          where('productId', '==', productId),
          orderBy('createdAt', 'desc')
        );
        const reviewsSnap = await getDocs(reviewsQ);
        setReviews(reviewsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [productId]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !productId) return;
    setReviewLoading(true);
    try {
      const reviewData = {
        productId,
        userId: user.uid,
        userName: user.displayName || user.email?.split('@')[0] || 'Anonymous',
        rating,
        comment,
        createdAt: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, 'reviews'), reviewData);
      setReviews([{ id: docRef.id, ...reviewData, createdAt: { toDate: () => new Date() } }, ...reviews]);
      setComment('');
      setRating(5);
    } catch (error) {
      console.error('Error adding review:', error);
      alert('Failed to post review. Please try again.');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Product Not Found</h1>
        <Link to="/categories" className="text-orange-600 font-bold uppercase tracking-widest text-sm hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
      <Link to="/categories" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors mb-10">
        <ArrowLeft className="w-4 h-4" />
        Back to Results
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 mb-32">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-square bg-gray-50 rounded-[40px] overflow-hidden"
        >
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>

        {/* Product Details */}
        <div className="space-y-10">
          <div>
            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.4em] mb-4 block">
              {product.category} COLLECTION
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex text-orange-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4 fill-current", i >= rating && "text-gray-200 fill-transparent")} />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {reviews.length} Customer Reviews
              </span>
            </div>
          </div>

          <p className="text-3xl font-light text-gray-900">${product.price.toLocaleString()}</p>

          <p className="text-gray-600 leading-relaxed max-w-lg">
            {product.description || "A premium product carefully crafted for quality and durability. Experience excellence with Quick Pick's exclusive collection."}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-3 py-5 bg-gray-50 text-gray-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all transform active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={() => setIsOrderModalOpen(true)}
              className="px-8 py-5 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-700 transition-all transform active:scale-95 shadow-xl shadow-orange-600/20"
            >
              Buy it Now
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-10 border-t border-gray-100">
             <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Free Express Shipping</span>
             </div>
             <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest">2 Year Warranty</span>
             </div>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <section className="max-w-4xl">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black uppercase tracking-tight">Customer Reviews</h2>
          <div className="h-px flex-1 bg-gray-100 ml-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Post Review */}
          <div className="md:col-span-1">
            {user ? (
              <div className="bg-gray-50 p-8 rounded-[32px] sticky top-28">
                <h3 className="text-xs font-black uppercase tracking-widest mb-6">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3">Rating</label>
                    <div className="flex gap-2">
                       {[1,2,3,4,5].map(star => (
                         <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={cn(
                            "p-1 transition-colors",
                            star <= rating ? "text-orange-500" : "text-gray-300"
                          )}
                         >
                           <Star className={cn("w-5 h-5", star <= rating && "fill-current")} />
                         </button>
                       ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3">Comment</label>
                    <textarea
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your thoughts..."
                      rows={4}
                      className="w-full px-5 py-4 bg-white border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-orange-600 transition-all resize-none shadow-sm"
                    />
                  </div>
                  <button
                    disabled={reviewLoading}
                    className="w-full py-4 bg-black text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-orange-600 transition-all disabled:opacity-50"
                  >
                    {reviewLoading ? 'Posting...' : 'Post Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-gray-50 p-8 rounded-[32px] text-center">
                <MessageSquare className="w-8 h-8 text-gray-300 mx-auto mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Login to share your feedback</p>
                <Link to="/profile" className="inline-block px-8 py-3 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-sm">
                  Login
                </Link>
              </div>
            )}
          </div>

          {/* Review List */}
          <div className="md:col-span-2 space-y-8">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div key={rev.id} className="p-8 bg-white rounded-[32px] border border-gray-50 shadow-sm relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black text-xs uppercase">
                      {rev.userName[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-black uppercase tracking-tight text-gray-900">{rev.userName}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {rev.createdAt?.toDate ? rev.createdAt.toDate().toLocaleDateString() : 'Just now'}
                      </p>
                    </div>
                  </div>
                  <div className="flex text-orange-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("w-3 h-3 fill-current", i >= rev.rating && "text-gray-200 fill-transparent")} />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))
            ) : (
              <div className="py-20 text-center bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
                <MessageSquare className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">No reviews yet. Be the first!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        product={product}
      />
    </div>
  );
}
