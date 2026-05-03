import { motion } from 'motion/react';
import { Target, Heart, Award, Users } from 'lucide-react';

export function About() {
  return (
    <div className="pb-20">
      {/* Page Header */}
      <section className="bg-gray-50 py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.5em] mb-4"
          >
            EST. 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter mb-8"
          >
            Our Story. Our Vision.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed font-light"
          >
            Quick Pick is a trusted online shopping store where you can find quality products at affordable prices. We believe shopping should be easy, fast, and exciting.
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop" 
              alt="Store Interior" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-black uppercase tracking-tight">The Quick Pick Philosophy</h2>
              <div className="h-1.5 w-20 bg-orange-600 rounded-full" />
            </div>
            <p className="text-gray-600 leading-relaxed italic border-l-4 border-gray-100 pl-6 text-lg">
              "We curate elegance for the modern individual who values both time and quality. Every item in our collection is handpicked to ensure it meets our rigorous standards of excellence."
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              {[
                { icon: <Target className="w-5 h-5 text-orange-600" />, title: 'Curated Quality' },
                { icon: <Heart className="w-5 h-5 text-orange-600" />, title: 'Customer First' },
                { icon: <Award className="w-5 h-5 text-orange-600" />, title: 'Premium Service' },
                { icon: <Users className="w-5 h-5 text-orange-600" />, title: 'Global Community' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 rounded-lg">{item.icon}</div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-700">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Customers', value: '10K+' },
              { label: 'Products', value: '250+' },
              { label: 'Countries', value: '15+' },
              { label: 'Satisfaction', value: '99%' },
            ].map((stat, i) => (
              <div key={i} className="text-white">
                <p className="text-4xl md:text-6xl font-black mb-2 text-orange-600">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
