import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';
import { Filter } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = [
  { id: 'all', name: 'All Collection', icon: '✨' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
  { id: 'bags', name: 'Bags', icon: '💰' },
  { id: 'watches', name: 'Watches', icon: '⌚' },
  { id: 'clothing', name: 'Clothing', icon: '👕' },
];

export function Categories() {
  const { category: urlCategory } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const activeCategory = urlCategory || 'all';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        if (activeCategory !== 'all') {
          q = query(collection(db, 'products'), where('category', '==', activeCategory), orderBy('createdAt', 'desc'));
        }
        const snapshot = await getDocs(q);
        setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filter */}
        <aside className="w-full md:w-64 space-y-10">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <Filter className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-bold uppercase tracking-tight">Categories</h3>
            </div>
            <div className="space-y-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.id === 'all' ? '/categories' : `/categories/${cat.id}`}
                  className={cn(
                    "flex items-center justify-between px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all",
                    activeCategory === cat.id
                      ? "bg-black text-white shadow-xl shadow-black/10 scale-105"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  )}
                >
                  <span>{cat.name}</span>
                  <span className="text-lg">{cat.icon}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-orange-600 p-8 rounded-3xl text-white">
            <h4 className="text-xl font-black uppercase tracking-tight mb-4 leading-tight">Seasonal Sale up to 50% Off</h4>
            <p className="text-xs font-medium opacity-80 uppercase tracking-widest mb-6">Limited period offer on selected items</p>
            <button className="w-full py-4 bg-white text-orange-600 rounded-xl font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
              Check Deals
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <p className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.3em] mb-2">Displaying</p>
              <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">
                {CATEGORIES.find(c => c.id === activeCategory)?.name || 'Collection'}
              </h2>
            </div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">
              {products.length} Products Found
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[4/5] bg-gray-100 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.length > 0 ? (
                products.map(product => (
                  <ProductCard key={product.id} product={product as any} />
                ))
              ) : (
                <div className="col-span-full py-32 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold uppercase tracking-[0.2em]">No products available in this category</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
