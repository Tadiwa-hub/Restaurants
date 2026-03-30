import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1a1a1a] selection:bg-[#2D5016] selection:text-white">
      <Navbar />

      <main className="relative pt-20 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#2D5016]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#F97316]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-80px)] gap-12 py-12">
            
            {/* Left Content: Typography & CTA */}
            <div className="flex-1 max-w-2xl z-10 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/80 border border-[#2D5016]/10 shadow-sm mb-8 animate-float">
                  <span className="flex h-2 w-2 rounded-full bg-[#F97316]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2D5016]">
                    Freshly Prepared in Harare
                  </span>
                </div>

                <h1 className="text-[14vw] lg:text-[9rem] font-black leading-[0.8] tracking-tighter mb-8 group">
                  URBAN <br/>
                  <span className="font-serif italic font-medium text-[#2D5016] tracking-normal">Bites.</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-500 font-light max-w-lg mb-12 leading-relaxed mx-auto lg:mx-0">
                  Elevating casual dining with bold flavors and locally sourced ingredients. Experience the rhythm of the city.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/menu"
                      className="group relative inline-flex items-center justify-center gap-6 bg-[#2D5016] text-white font-bold px-10 py-6 rounded-[2rem] shadow-2xl shadow-[#2D5016]/20 transition-all overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-[#F97316] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                      <span className="relative z-10 text-xl tracking-widest uppercase">Explore Menu</span>
                      <svg className="relative z-10 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </motion.div>

                  <div className="flex -space-x-3">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-[#FAF9F6] bg-gray-200 overflow-hidden shadow-sm">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                      </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-[#FAF9F6] bg-[#F97316] flex items-center justify-center text-white text-xs font-black shadow-sm">
                      500+
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Content: Immersive Image & Floating Badges */}
            <div className="flex-1 relative w-full lg:w-auto h-[50vh] lg:h-[80vh] flex items-center justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: 100, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="relative w-full max-w-[600px] h-full"
              >
                {/* Main Hero Image */}
                <div className="absolute inset-0 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(45,80,22,0.15)] bg-white p-4">
                  <img 
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200" 
                    alt="Signature Bowl" 
                    className="w-full h-full object-cover rounded-[3rem]"
                  />
                </div>

                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 glass p-6 rounded-3xl shadow-xl z-20 border-[#2D5016]/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F97316]/10 rounded-2xl flex items-center justify-center">
                      <span className="text-2xl">🥗</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Best Seller</p>
                      <p className="text-lg font-black text-[#2D5016]">Harvest Bowl</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-10 -left-10 glass p-8 rounded-full shadow-2xl z-20 border-[#2D5016]/5 flex flex-col items-center justify-center rotate-[-10deg]"
                >
                  <span className="text-4xl font-black text-[#F97316]">4.9</span>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">Stars Rating</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Ticker / Featured Bar */}
      <div className="border-t border-gray-100 bg-white/50 backdrop-blur-sm py-12">
        <div className="container mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-center lg:justify-between gap-12 min-h-[60px]">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">Featured In</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <span className="text-2xl font-black tracking-tighter">THE FOODIE</span>
            <span className="text-2xl font-black tracking-tighter">HARARE DAILY</span>
            <span className="text-2xl font-black tracking-tighter">BITE MAG</span>
            <span className="text-2xl font-black tracking-tighter">URBAN EATS</span>
          </div>
        </div>
      </div>

      <footer className="py-12 bg-white text-center">
        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.5em]">Urban Bites • Redefining Flavor since 2024</p>
      </footer>
    </div>
  );
}
