import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Flame, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import { menuItems, categories } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { addToCart } = useCart();

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#fafbfc] pb-32 pt-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
           initial={{ opacity: 0, y: -10 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#2D5016] transition-all group font-bold text-sm uppercase tracking-widest text-shadow-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-4 leading-tight">
              Explore Our <span className="text-[#2D5016]">Menu</span>.
            </h1>
            <p className="text-gray-500 text-lg max-w-md font-light">
              Gourmet street food, handcrafted for the modern urban diner.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-2xl font-bold transition-all text-xs uppercase tracking-widest ${
                    activeCategory === category.id
                      ? 'bg-[#2D5016] text-white shadow-xl shadow-green-500/20 scale-105'
                      : 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100 hover:text-gray-600'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </header>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-50 group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {item.popular && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#F97316] text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                    <Flame className="w-4 h-4 fill-white" />
                    Bestseller
                  </div>
                )}

                <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform">
                   <button 
                     onClick={() => addToCart(item)}
                     className="bg-white text-[#2D5016] p-4 rounded-2xl shadow-xl hover:bg-[#2D5016] hover:text-white transition-all transform active:scale-90"
                   >
                     <Plus className="w-6 h-6" />
                   </button>
                </div>
              </div>
              
              <div className="p-8 pb-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-bold text-2xl text-gray-900 group-hover:text-[#2D5016] transition-colors leading-tight">{item.name}</h3>
                  <span className="text-2xl font-black text-[#F97316]">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-400 text-sm mb-10 leading-relaxed font-light line-clamp-2">{item.description}</p>
                
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart(item)}
                  className="w-full bg-gray-50 hover:bg-[#2D5016] text-gray-600 hover:text-white font-bold py-5 rounded-[1.5rem] flex items-center justify-center gap-3 transition-all text-[11px] uppercase tracking-[0.2em]"
                >
                  <Plus className="w-5 h-5" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
