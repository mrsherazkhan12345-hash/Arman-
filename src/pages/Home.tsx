import { useEffect, useState } from 'react';
import { collection, query, limit, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';
import { ArrowRight, Star, Truck, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(4));
        const snapshot = await getDocs(q);
        setFeaturedProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-gray-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="Hero background"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-2 mb-6">
              <span className="h-px w-8 bg-orange-600" />
              <span className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.5em]">Exclusive Fall Collection</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase mb-8">
              Welcome to <br />
              <span className="text-orange-600">Quick Pick</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-light">
              Everything you need in one place. Discover a curated selection of premium products designed for the contemporary lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/categories"
                className="group flex items-center justify-center gap-3 px-10 py-5 bg-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-orange-600 transition-all transform hover:scale-105 active:scale-95"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-10 py-5 bg-transparent border-2 border-black text-black rounded-full font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all transform hover:scale-105 active:scale-95"
              >
                Story
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Feature Scroll Indicator or Stats */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
           <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-12 rounded-full bg-black/10 flex items-start justify-center p-1"
           >
             <div className="w-1 h-3 rounded-full bg-orange-600" />
           </motion.div>
        </div>
      </section>

      {/* Services/Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Truck className="w-6 h-6" />, title: 'Fast Delivery', desc: 'Ships within 24 hours' },
            { icon: <ShieldCheck className="w-6 h-6" />, title: 'Secure Payment', desc: '100% secure checkout' },
            { icon: <Star className="w-6 h-6" />, title: 'Premium Quality', desc: 'Handpicked products' },
            { icon: <Zap className="w-6 h-6" />, title: 'Instant Support', desc: 'Available 24/7' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-3xl"
            >
              <div className="mb-4 p-4 bg-white text-orange-600 rounded-2xl shadow-sm">
                {feature.icon}
              </div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-2">{feature.title}</h4>
              <p className="text-gray-500 text-xs">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.3em] mb-4 block">New Arrivals</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter">Featured Items</h2>
          </div>
          <Link to="/categories" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-900 hover:text-orange-600 transition-colors">
            View All Collection
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-[4/5] bg-gray-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product as any} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-gray-50 rounded-3xl">
                <p className="text-gray-400 font-medium uppercase tracking-widest">No products found. Start adding in Admin Panel!</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Category Shortcuts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/categories/shoes" className="group relative h-[400px] rounded-3xl overflow-hidden">
            <img 
              src="/src/assets/images/regenerated_image_1777789803661.png" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Shoes"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Shoes Selection</h3>
              <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Explore Now</p>
            </div>
          </Link>
          <Link to="/categories/watches" className="group relative h-[400px] rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1524592093033-6839bb062e6d?q=80&w=1974&auto=format&fit=crop" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Watches"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Luxury Watches</h3>
              <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Explore Now</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
