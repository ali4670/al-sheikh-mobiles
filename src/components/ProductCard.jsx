import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, ArrowRight, Zap } from 'lucide-react';

const ProductCard = ({ product, onReserve }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative bg-emerald-950/20 border border-emerald-900/30 rounded-[3rem] overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-15px_rgba(16,185,129,0.15)] hover:border-primary/50 flex flex-col"
    >
      {/* 3D Glow Effect on Hover */}
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      
      {/* Visual Container */}
      <div className="relative aspect-square m-4 rounded-[2.5rem] bg-[#021812] flex items-center justify-center p-12 overflow-hidden border border-emerald-900/20 group-hover:border-primary/30 transition-all duration-700">
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* New Badge */}
        {product.isNew && (
          <div className="absolute top-6 left-6 px-4 py-1.5 bg-primary text-[#021812] text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg">
            New Epoch
          </div>
        )}

        {/* Floating Action */}
        <button 
          onClick={onReserve}
          className="absolute inset-0 bg-[#021812]/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4 p-8"
        >
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-[#021812] shadow-[0_0_30px_rgba(16,185,129,0.4)]">
            <ShoppingBag size={24} />
          </div>
          <span className="text-[12px] font-black uppercase tracking-[0.3em] text-white">Initialize Reservation</span>
        </button>
      </div>

      {/* Content Container */}
      <div className="px-10 pb-10 pt-4 flex flex-col flex-grow relative z-10">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">{product.brand}</span>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-900/20 rounded-full border border-emerald-800/30">
            <Star size={12} className="text-primary fill-primary" />
            <span className="text-[11px] font-bold text-white">4.9</span>
          </div>
        </div>

        <h3 className="text-2xl font-black text-white leading-tight mb-6 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <div className="mt-auto flex justify-between items-center pt-6 border-t border-emerald-900/30">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-emerald-500/40 uppercase tracking-widest mb-1">Starting at</span>
            <span className="text-3xl font-black text-white tracking-tighter">${product.price.toLocaleString()}</span>
          </div>
          <button 
            onClick={onReserve}
            className="w-14 h-14 rounded-2xl bg-emerald-900/30 text-primary border border-emerald-800/50 flex items-center justify-center transition-all duration-500 hover:bg-primary hover:text-[#021812] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95"
          >
            <Zap size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
