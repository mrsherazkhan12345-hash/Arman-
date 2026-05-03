import { ShoppingCart, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import React, { useState } from 'react';
import { OrderModal } from './OrderModal';
import { Link } from 'react-router-dom';

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/5"
      >
        <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
             {/* Optional: Add quick view button here */}
          </div>
        </Link>

        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.2em] mb-1">
                {product.category}
              </p>
              <Link to={`/product/${product.id}`}>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
                  {product.name}
                </h3>
              </Link>
            </div>
          </div>
          
          <p className="text-2xl font-light text-gray-900 mt-2">
            ${product.price.toLocaleString()}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all transform active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              Add
            </button>
            <button
              onClick={() => setIsOrderModalOpen(true)}
              className="flex items-center justify-center gap-2 py-3 bg-orange-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-orange-700 transition-all transform active:scale-95"
            >
              Order
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        product={product}
      />
    </>
  );
}
