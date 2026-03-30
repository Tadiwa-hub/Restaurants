import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { restaurantInfo } from '../data/menuData';

export default function CartDrawer() {
  const { 
    cart, 
    customerName,
    setCustomerName,
    arrivalTime,
    setArrivalTime,
    isCartOpen, 
    setIsCartOpen, 
    addToCart, 
    removeFromCart, 
    getTotalItems, 
    getTotalPrice, 
    formatWhatsAppMessage 
  } = useCart();

  const handleWhatsAppOrder = () => {
    if (!customerName || !arrivalTime) {
      alert("Please provide your name and arrival time for the reservation.");
      return;
    }
    const url = formatWhatsAppMessage(restaurantInfo.whatsapp);
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm md:max-w-md bg-white z-[80] shadow-2xl flex flex-col sm:rounded-l-[3rem]"
          >
            <div className="flex items-center justify-between p-8 border-b border-gray-50/50">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Your Order</h2>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">{getTotalItems()} Items Selected</p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <ShoppingCart className="w-12 h-12 text-gray-200" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">Hungry?</h3>
                <p className="text-gray-400 font-light mb-8">Add something delicious from the menu to start your order.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#2D5016] text-white font-black px-10 py-5 rounded-2xl shadow-xl shadow-green-900/20 hover:scale-105 transition-transform uppercase tracking-widest text-sm"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  {/* Reservation Details */}
                  <div className="space-y-4 bg-[#2D5016]/5 p-6 rounded-[2rem] border border-[#2D5016]/10">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2D5016] mb-2">Reservation Details</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Your Name</label>
                        <input 
                          type="text" 
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-white border border-gray-100 px-4 py-3.5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5016]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Arrival Time</label>
                        <input 
                          type="time" 
                          value={arrivalTime}
                          onChange={(e) => setArrivalTime(e.target.value)}
                          className="w-full bg-white border border-gray-100 px-4 py-3.5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5016]/20 transition-all font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Selected Items</p>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-6 group"
                      >
                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-[#2D5016] transition-colors truncate">{item.name}</h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[#F97316] font-black text-sm mb-2">${item.price.toFixed(2)}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                              >
                                <Minus className="w-3.5 h-3.5 text-gray-400" />
                              </button>
                              <span className="w-8 text-center font-black text-gray-900 text-xs">{item.quantity}</span>
                              <button
                                onClick={() => addToCart(item)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                              >
                                <Plus className="w-3.5 h-3.5 text-gray-400" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 space-y-6 sm:rounded-t-[3rem] border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.02)] pt-10 pb-20 sm:pb-8">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Pre-order Total</span>
                    <span className="text-3xl font-black text-gray-900">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppOrder}
                    disabled={!customerName || !arrivalTime}
                    className={`w-full text-white font-black py-6 rounded-[1.5rem] flex items-center justify-center gap-4 shadow-2xl transition-all text-sm uppercase tracking-[0.2em] ${
                      (!customerName || !arrivalTime) 
                      ? 'bg-gray-300 shadow-none cursor-not-allowed' 
                      : 'bg-[#25D366] shadow-green-500/20 hover:bg-[#20bd5a]'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span>Reserve & Send Order</span>
                  </motion.button>
                  {(!customerName || !arrivalTime) && (
                    <p className="text-[10px] text-center text-red-400 font-bold uppercase tracking-widest animate-pulse">
                      Enter Name & Time to Proceed
                    </p>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
