import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Calendar, User, Phone, CheckCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { createOrder } from '../lib/orders';

const ReservationModal = ({ isOpen, onClose, product }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    pickupDate: new Date().toISOString().split('T')[0]
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReserve = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createOrder({
        product_name: product.name,
        product_id: product.id,
        price: product.price,
        customer_name: formData.fullName,
        customer_phone: formData.phone,
        pickup_date: formData.pickupDate,
        status: 'pending'
      });
      setStep(2);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create reservation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-[3.5rem] w-full max-w-[600px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-10 w-12 h-12 flex items-center justify-center bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all"
          >
            <X size={20} className="text-slate-900" />
          </button>

          {step === 1 ? (
            <div className="flex flex-col">
              {/* Header */}
              <div className="p-12 pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Zap size={20} className="text-primary" />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Priority Reservation</span>
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Secure Your Unit</h2>
                <p className="text-slate-500 font-medium">Experience the future of mobile technology.</p>
              </div>

              {/* Product Preview */}
              <div className="px-12 mb-8">
                <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                  <div className="w-20 h-20 bg-white rounded-3xl p-3 flex items-center justify-center shadow-sm">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{product.brand}</span>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{product.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-primary font-black text-lg">${product.price.toLocaleString()}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 py-0.5 bg-white rounded-md border border-slate-100">In Stock</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleReserve} className="px-12 pb-12 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Identity</label>
                    <div className="relative group">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                      <input 
                        required 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary focus:bg-white transition-all font-bold text-slate-900" 
                        placeholder="John Doe" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Mobile Number</label>
                    <div className="relative group">
                      <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                      <input 
                        required 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary focus:bg-white transition-all font-bold text-slate-900" 
                        placeholder="+963 --- --- ---" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Preferred Collection Date</label>
                  <div className="relative group">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                      required 
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleInputChange}
                      type="date"
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary focus:bg-white transition-all font-bold text-slate-900" 
                    />
                  </div>
                </div>

                <button 
                  disabled={loading}
                  className="w-full group relative overflow-hidden bg-slate-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[12px] flex items-center justify-center gap-3 hover:bg-primary transition-all duration-500 shadow-2xl active:scale-95 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      Encrypting...
                    </div>
                  ) : (
                    <>
                      Execute Reservation
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Secured by Al-Sheikh Mobile Protocol</span>
                </div>
              </form>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-20 text-center flex flex-col items-center gap-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
                <div className="relative w-24 h-24 bg-primary rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl rotate-12">
                  <CheckCircle size={48} />
                </div>
              </div>
              
              <div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Transmission Successful</h2>
                <p className="text-slate-500 font-medium max-w-sm mx-auto">
                  Your reservation for the <span className="text-primary font-black uppercase">{product.name}</span> has been successfully logged. Our concierge will contact you shortly.
                </p>
              </div>

              <div className="p-8 bg-slate-50 rounded-[2.5rem] w-full space-y-4 border border-slate-100">
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Order Reference</span>
                  <span className="text-slate-900">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest border-t border-slate-200/50 pt-4">
                  <span className="text-slate-400">Collection Point</span>
                  <span className="text-slate-900">Flagship Store</span>
                </div>
              </div>

              <button 
                onClick={onClose}
                className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-[11px] hover:bg-primary transition-all active:scale-95 shadow-xl"
              >
                Return to Gallery
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ReservationModal;
