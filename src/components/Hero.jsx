import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Shield, Zap, Smartphone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FloatingShape = ({ className, delay = 0, duration = 6 }) => (
  <motion.div
    initial={{ y: 0, rotate: 0 }}
    animate={{ 
      y: [0, -20, 0],
      rotate: [0, 10, 0],
      scale: [1, 1.05, 1]
    }}
    transition={{ 
      duration, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
  />
);

const Hero = () => {
  return (
    <section className="relative pt-48 pb-32 overflow-hidden bg-[#021812]">
      {/* 3D Floating Atmosphere */}
      <div className="absolute inset-0 z-0">
        <FloatingShape className="top-[10%] left-[10%] w-96 h-96 bg-primary" duration={8} />
        <FloatingShape className="bottom-[10%] right-[10%] w-[500px] h-[500px] bg-emerald-900" delay={2} duration={10} />
        <FloatingShape className="top-[40%] right-[20%] w-64 h-64 bg-primary-deep" delay={1} duration={7} />
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Main Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-6 py-2 bg-emerald-950/50 border border-emerald-900/50 rounded-full mb-10 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">New Collection Available</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl md:text-[110px] font-black leading-[0.85] tracking-tighter text-white mb-10"
            >
              FUTURE <br />
              <span className="text-primary italic-accent">Defined.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-emerald-100/60 max-w-xl leading-relaxed mb-12 font-medium"
            >
              Al-Sheikh Mobiles merges high-end engineering with emerald elegance. Discover devices that aren't just tools, but masterpieces of design.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-8 items-center"
            >
              <Link to="/shop" className="group relative px-10 py-5 bg-primary text-[#021812] font-black uppercase tracking-widest text-xs rounded-2xl transition-all duration-500 hover:bg-white hover:shadow-[0_20px_40px_rgba(16,185,129,0.3)] hover:-translate-y-1">
                Explore The Gallery
                <ArrowRight size={18} className="inline-block ml-3 transition-transform group-hover:translate-x-2" />
              </Link>
              
              <button className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-white hover:text-primary transition-colors group">
                The Experience
                <div className="w-14 h-14 rounded-full border border-emerald-800 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                  <ChevronRight size={20} />
                </div>
              </button>
            </motion.div>

            {/* Smart Metrics */}
            <div className="grid grid-cols-3 gap-12 mt-24 pt-10 border-t border-emerald-900/30 w-full max-w-2xl">
              {[
                { icon: Globe, label: 'Global', sub: 'Warranty' },
                { icon: Shield, label: 'Secured', sub: 'Exchange' },
                { icon: Zap, label: 'Instant', sub: 'Setup' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + (i * 0.1) }}
                  className="flex flex-col gap-2"
                >
                  <item.icon size={20} className="text-primary" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-white">{item.label}</span>
                  <span className="text-[10px] font-bold text-emerald-500/50 uppercase tracking-widest leading-none">{item.sub}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative z-10 group"
            >
              {/* Main Image Card */}
              <div className="relative p-3 bg-emerald-950/30 backdrop-blur-2xl rounded-[4rem] border border-emerald-800/50 shadow-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=1200" 
                  alt="Flagship Smartphone" 
                  className="w-full h-auto rounded-[3.5rem] object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000 scale-[1.02] group-hover:scale-105"
                />
                
                {/* Floating UI Elements */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute bottom-10 left-10 right-10 p-8 bg-emerald-950/80 backdrop-blur-xl border border-emerald-700/50 rounded-[2.5rem] shadow-3xl"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Limited Edition</span>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <div className="w-2 h-2 rounded-full bg-emerald-800"></div>
                      <div className="w-2 h-2 rounded-full bg-emerald-800"></div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white leading-tight">iPhone 15 Pro <br />Emerald Carbon</h3>
                </motion.div>
              </div>

              {/* Decorative 3D elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary rounded-3xl blur-[80px] opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500 rounded-full blur-[100px] opacity-20"></div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
