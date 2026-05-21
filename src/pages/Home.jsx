import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ReservationModal from '../components/ReservationModal';
import { ArrowRight, Smartphone, Watch, Headphones, Speaker, Zap, Shield, Sparkles } from 'lucide-react';

const featuredProducts = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 1199,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=500&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 2,
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=500&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 3,
    name: "Pixel 9 Pro",
    brand: "Google",
    price: 999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=500&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 4,
    name: "Apple Watch Ultra",
    brand: "Apple",
    price: 799,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1434493907317-a46b53b81882?q=80&w=500&auto=format&fit=crop",
    isNew: true
  }
];

const categories = [
  { name: "Phones", icon: Smartphone, color: "text-emerald-500" },
  { name: "Watches", icon: Watch, color: "text-emerald-400" },
  { name: "Audio", icon: Headphones, color: "text-emerald-300" },
  { name: "Extra", icon: Speaker, color: "text-emerald-200" },
];

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col bg-[#021812] overflow-hidden">
      <Hero />

      {/* Floating 3D Elements Container */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <motion.div 
            animate={{ y: [0, 50, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-[10%] left-[-5%] w-64 h-64 bg-primary/10 rounded-full blur-[100px]"
          />
          <motion.div 
            animate={{ y: [0, -50, 0], rotate: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-[40%] right-[-5%] w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px]"
          />
        </div>

        {/* Categories Section */}
        <section className="container relative z-10 py-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Navigation Hub</span>
              <h2 className="text-5xl font-black text-white tracking-tighter leading-none">Smart <br /><span className="text-primary">Classification.</span></h2>
            </div>
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">
              Browse All Access
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-10 bg-emerald-950/20 border border-emerald-900/30 rounded-[3rem] hover:border-primary/50 transition-all duration-700 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-[0.03] transition-opacity"></div>
                <div className={`w-16 h-16 rounded-2xl bg-emerald-900/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500 ${cat.color}`}>
                  <cat.icon size={28} />
                </div>
                <h3 className="text-xl font-black text-white mb-2">{cat.name}</h3>
                <span className="text-[10px] font-bold text-emerald-500/40 uppercase tracking-widest flex items-center gap-2">
                  View Specs <ArrowRight size={10} />
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="container relative z-10 py-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-white">
            <div>
              <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Innovation Lab</span>
              <h2 className="text-5xl font-black tracking-tighter leading-none">The New <br /><span className="italic-accent text-primary">Standard.</span></h2>
            </div>
            <div className="flex items-center gap-4 bg-emerald-950/50 p-2 border border-emerald-900/50 rounded-2xl">
              <span className="px-6 py-2 bg-primary text-[#021812] rounded-xl text-[10px] font-black uppercase tracking-widest">Recent</span>
              <span className="px-6 py-2 text-emerald-500 rounded-xl text-[10px] font-black uppercase tracking-widest">Upcoming</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard 
                  product={product} 
                  onReserve={() => handleOpenModal(product)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Dynamic Promo Section */}
        <section className="container relative z-10 py-32">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="relative p-20 bg-emerald-950/30 border border-emerald-800/50 rounded-[5rem] overflow-hidden group shadow-3xl"
          >
            {/* 3D Glow Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary opacity-10 rounded-full blur-[150px] -z-10 animate-pulse"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/10 rounded-full mb-8">
                  <Sparkles size={14} className="text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">Smart Rewards Program</span>
                </div>
                <h2 className="text-6xl font-black text-white leading-tight tracking-tighter mb-8">
                  Elevate Your <br />
                  <span className="text-primary">Digital Identity.</span>
                </h2>
                <p className="text-lg text-emerald-100/40 mb-12 max-w-md">
                  Join the Al-Sheikh circle. Get early access to limited edition emerald series and concierge setup services.
                </p>
                <button className="px-12 py-5 bg-white text-[#021812] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary transition-all duration-500 shadow-2xl">
                  Become a Member
                </button>
              </div>
              <div className="relative">
                <div className="aspect-square bg-emerald-900/20 rounded-[4rem] border border-emerald-800/50 p-12 relative overflow-hidden group-hover:border-primary/50 transition-all duration-700">
                  <img 
                    src="https://images.unsplash.com/photo-1556656793-062ff9878258?auto=format&fit=crop&w=800" 
                    className="w-full h-full object-cover rounded-[3rem] grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                    alt="Premium Experience"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021812] to-transparent opacity-60"></div>
                  <div className="absolute bottom-10 left-10 text-white">
                    <span className="text-4xl font-black leading-none">30% OFF</span>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mt-2">Accessories Bundle</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <ReservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </div>
  );
};

export default Home;
