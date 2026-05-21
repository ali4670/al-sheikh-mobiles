import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  Search,
  ChevronRight,
  Filter,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Shield,
  Smartphone,
  Calendar,
  DollarSign
} from 'lucide-react';
import { getOrders, subscribeToOrders, updateOrderStatus } from '../lib/orders';

const StatCard = ({ label, value, icon: Icon, trend, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="group relative p-8 bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-700"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/5 rounded-full blur-3xl group-hover:bg-${color}/10 transition-colors`}></div>
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl bg-${color}/10 text-${color}`}>
          <Icon size={24} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 block mb-2">{label}</span>
      <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{value}</h3>
    </div>
  </motion.div>
);

const Admin = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data || []);
      } catch (err) {
        console.error('Admin error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
    const sub = subscribeToOrders((newOrder) => setOrders(prev => [newOrder, ...prev]));
    return () => { if (sub?.unsubscribe) sub.unsubscribe(); };
  }, []);

  const handleStatusUpdate = async (id, status) => {
    await updateOrderStatus(id, status);
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const revenue = orders.reduce((acc, o) => acc + (o.status === 'completed' ? Number(o.price) : 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'pending');
  
  const filteredOrders = orders.filter(o => 
    o.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.product_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-40 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-8">
        
        {/* Top Navigation Bar */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 mb-16">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
                <LayoutDashboard className="text-white" size={28} />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary">Management Suite</span>
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Smart Dashboard</h1>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm">
            {['Overview', 'Inventory', 'Orders', 'Settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3.5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${
                  activeTab === tab 
                  ? 'bg-primary text-white shadow-xl shadow-emerald-100 scale-105' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <StatCard label="Total Revenue" value={`$${revenue.toLocaleString()}`} icon={DollarSign} trend={12.5} color="emerald" delay={0.1} />
              <StatCard label="Active Orders" value={orders.length} icon={Package} trend={5.2} color="blue" delay={0.2} />
              <StatCard label="Pending" value={pendingOrders.length} icon={Clock} trend={-2.4} color="amber" delay={0.3} />
            </div>

            {/* Orders Table Container */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-100 rounded-[3.5rem] shadow-xl shadow-slate-200/40 overflow-hidden"
            >
              <div className="p-10 flex flex-col md:flex-row justify-between items-center gap-6 bg-white border-b border-slate-50">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-4">
                  Recent Transmissions
                  <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">
                    {filteredOrders.length} Found
                  </span>
                </h2>
                <div className="relative w-full md:w-80 group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Quick Filter..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-14 pr-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary focus:bg-white transition-all text-sm font-bold"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-[10px] text-slate-400 font-black uppercase tracking-widest border-b border-slate-50">
                      <th className="px-10 py-6 text-left">Entity Info</th>
                      <th className="py-6 text-left">Specification</th>
                      <th className="py-6 text-left">Classification</th>
                      <th className="py-6 text-left">Valuation</th>
                      <th className="px-10 py-6 text-right">Protocol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    <AnimatePresence>
                      {filteredOrders.map((order, idx) => (
                        <motion.tr 
                          key={order.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="group hover:bg-slate-50/50 transition-colors"
                        >
                          <td className="px-10 py-8">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                {order.customer_name[0]}
                              </div>
                              <div>
                                <div className="font-black text-slate-900 mb-1">{order.customer_name}</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{order.customer_phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-8">
                            <div className="font-bold text-slate-700 flex items-center gap-2">
                              <Smartphone size={14} className="text-slate-300" />
                              {order.product_name}
                            </div>
                          </td>
                          <td className="py-8">
                            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${
                              order.status === 'completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                              order.status === 'cancelled' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                              'bg-amber-50 text-amber-600 border-amber-100'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                order.status === 'completed' ? 'bg-emerald-500' : 
                                order.status === 'cancelled' ? 'bg-rose-500' : 'bg-amber-500'
                              } animate-pulse`}></span>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-8">
                            <div className="font-black text-slate-900 tracking-tighter text-lg">${Number(order.price).toLocaleString()}</div>
                          </td>
                          <td className="px-10 py-8 text-right">
                            {order.status === 'pending' ? (
                              <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                <button 
                                  onClick={() => handleStatusUpdate(order.id, 'completed')}
                                  className="p-3 bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-600 active:scale-90 transition-all"
                                >
                                  <CheckCircle size={18} />
                                </button>
                                <button 
                                  onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                                  className="p-3 bg-white border border-slate-100 text-rose-500 rounded-xl hover:bg-rose-50 active:scale-90 transition-all"
                                >
                                  <XCircle size={18} />
                                </button>
                              </div>
                            ) : (
                              <button className="p-3 text-slate-200 hover:text-slate-400 transition-colors"><MoreVertical size={20} /></button>
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* Real-time Feed */}
            <div className="bg-slate-900 rounded-[3.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-emerald-900/20">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-20 rounded-full blur-[100px]"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black uppercase tracking-[0.2em] flex items-center gap-3">
                    <Zap className="text-primary" size={20} />
                    Live Metrics
                  </h3>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <TrendingUp size={20} className="text-primary" />
                  </div>
                </div>

                <div className="space-y-8">
                  {[
                    { label: 'System Health', val: 99.8, suffix: '%', icon: Shield },
                    { label: 'Cloud Latency', val: 24, suffix: 'ms', icon: Zap },
                    { label: 'Database Sync', val: 100, suffix: '%', icon: LayoutDashboard }
                  ].map((metric, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-white/40">
                        <span className="flex items-center gap-2">
                          <metric.icon size={12} className="text-primary" />
                          {metric.label}
                        </span>
                        <span className="text-white">{metric.val}{metric.suffix}</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.val}%` }}
                          transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                          className="h-full bg-primary"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions / Schedule */}
            <div className="bg-white border border-slate-100 rounded-[3.5rem] p-10 shadow-xl shadow-slate-200/40">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Calendar className="text-primary" size={20} />
                Operation Schedule
              </h3>
              <div className="space-y-6">
                {orders.filter(o => o.status === 'pending').slice(0, 4).map((order, i) => (
                  <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-primary font-black group-hover:bg-primary group-hover:text-white transition-all">
                      {order.pickup_date?.split('-')[2] || '??'}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{order.customer_name}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pickup: {order.product_name}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-5 bg-slate-900 text-white rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-xl active:scale-95">
                View Full Calendar
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
