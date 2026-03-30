import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, LayoutGrid, PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const location = useLocation();
  const { getTotalItems, setIsCartOpen } = useCart();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[60] bg-[#FAF9F6]/80 backdrop-blur-xl border-b border-gray-100/50 flex items-center justify-between px-6 lg:px-12 py-5">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-11 h-11 bg-[#2D5016] rounded-2xl flex items-center justify-center transform group-hover:rotate-[10deg] transition-all duration-500 shadow-2xl shadow-[#2D5016]/20 ring-4 ring-white/50">
            <span className="text-white font-black text-xl">U</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">Urban Bites</span>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#F97316]">Harare</span>
          </div>
        </Link>
      </header>

      {/* Persistent Navigation: PINNED AT BOTTOM */}
      <nav className="fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-2xl border-t border-gray-100 shadow-[0_-10px_50px_rgba(0,0,0,0.05)] pb-safe">
        <div className="max-w-md mx-auto flex justify-around items-center py-4 px-6">
          <Link to="/" className={`relative flex flex-col items-center gap-1 group transition-all ${isActive('/') ? 'text-[#2D5016]' : 'text-gray-400'}`}>
            <div className="flex flex-col items-center">
              <svg className={`w-6 h-6 transition-transform ${isActive('/') ? 'scale-110' : 'group-hover:scale-110'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-1">Home</span>
            </div>
            {isActive('/') && <motion.div layoutId="nav-active" className="absolute -bottom-1 w-1 h-1 bg-[#2D5016] rounded-full" />}
          </Link>
          
          <Link to="/menu" className={`relative flex flex-col items-center gap-1 group transition-all ${isActive('/menu') ? 'text-[#2D5016]' : 'text-gray-400'}`}>
            <div className="flex flex-col items-center">
              <LayoutGrid className={`w-6 h-6 transition-transform ${isActive('/menu') ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-1">Menu</span>
            </div>
            {isActive('/menu') && <motion.div layoutId="nav-active" className="absolute -bottom-1 w-1 h-1 bg-[#2D5016] rounded-full" />}
          </Link>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center gap-1 group transition-all text-gray-400 hover:text-[#2D5016]"
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <AnimatePresence>
                {getTotalItems() > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-3 -right-3 w-5 h-5 bg-[#F97316] text-white text-[9px] font-black rounded-full flex items-center justify-center ring-2 ring-white shadow-lg"
                  >
                    {getTotalItems()}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-1">Cart</span>
          </button>

          <a href="https://wa.me/263788855057" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group text-gray-400 hover:text-[#2D5016] transition-all">
            <div className="flex flex-col items-center">
              <PhoneCall className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-1">Chat</span>
            </div>
          </a>
        </div>
      </nav>
    </>
  );
}
