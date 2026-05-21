import React, { useState, useEffect } from 'react';
import { Smartphone, User, Menu, X, ArrowRight, Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Admin', path: '/admin' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[150] transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="container mx-auto px-6">
        <div className={`relative overflow-hidden rounded-[2.5rem] px-8 py-4 flex justify-between items-center transition-all duration-700 ${scrolled ? 'bg-emerald-950/40 backdrop-blur-2xl border border-white/10 shadow-2xl scale-[0.98]' : 'bg-transparent border border-transparent'}`}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group relative z-10">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:rotate-[-10deg] shadow-lg shadow-emerald-900/20">
               <Smartphone className="text-[#021812]" size={24} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-white">AL-SHEIKH</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Mobiles</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10 relative z-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-emerald-100/40'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 relative z-10">
            <Link to="/shop" className="group hidden sm:flex items-center gap-3 bg-primary text-[#021812] text-[11px] font-black uppercase tracking-widest px-8 py-4 rounded-2xl transition-all duration-500 hover:bg-white hover:shadow-xl">
              Reserve Now
              <Zap size={14} className="transition-transform duration-500 group-hover:scale-110" />
            </Link>
            
            <button 
              className="lg:hidden w-12 h-12 flex items-center justify-center text-white bg-white/5 rounded-2xl hover:bg-white/10 transition-all"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-28 left-6 right-6 p-10 bg-[#021812]/95 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-3xl z-[160]"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-extrabold text-white flex justify-between items-center group"
                >
                  {link.name}
                  <ArrowRight size={20} className="text-primary opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-2" />
                </Link>
              ))}
              <Link to="/shop" onClick={() => setIsOpen(false)} className="w-full py-6 bg-primary text-[#021812] rounded-2xl font-black uppercase tracking-widest text-[11px] flex justify-center items-center gap-3">
                Get Started <Zap size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
