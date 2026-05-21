import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ReservationModal from '../components/ReservationModal';
import { Search, Filter, Smartphone, Watch, Headphones, Zap, Battery, Speaker } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Products', icon: null },
  { id: 'smartphones', name: 'Smartphones', icon: Smartphone },
  { id: 'watches', name: 'Smart Watches', icon: Watch },
  { id: 'audio', name: 'Audio', icon: Headphones },
  { id: 'chargers', name: 'Chargers', icon: Zap },
  { id: 'powerbanks', name: 'Powerbanks', icon: Battery },
  { id: 'accessories', name: 'Accessories', icon: Speaker },
];

const allProducts = [
  // Smartphones
  { id: 1, category: 'smartphones', name: "iPhone 16 Pro Max", brand: "Apple", price: 1199, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500" },
  { id: 2, category: 'smartphones', name: "Galaxy S24 Ultra", brand: "Samsung", price: 1299, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500" },
  { id: 3, category: 'smartphones', name: "Pixel 9 Pro", brand: "Google", price: 999, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500" },
  
  // Watches
  { id: 4, category: 'watches', name: "Apple Watch Ultra 2", brand: "Apple", price: 799, image: "https://images.unsplash.com/photo-1434493907317-a46b53b81882?auto=format&fit=crop&w=500" },
  { id: 5, category: 'watches', name: "Galaxy Watch 6 Classic", brand: "Samsung", price: 399, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=500" },
  
  // Audio
  { id: 6, category: 'audio', name: "AirPods Max", brand: "Apple", price: 549, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500" },
  { id: 7, category: 'audio', name: "Sony WH-1000XM5", brand: "Sony", price: 399, image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=500" },
  
  // Chargers & Powerbanks
  { id: 8, category: 'chargers', name: "MagSafe Charger", brand: "Apple", price: 39, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=500" },
  { id: 9, category: 'powerbanks', name: "Anker 737 Power Bank", brand: "Anker", price: 149, image: "https://images.unsplash.com/photo-1609592424083-d34979e27609?auto=format&fit=crop&w=500" },
  { id: 10, category: 'chargers', name: "65W GaN Fast Charger", brand: "Ugreen", price: 45, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500" },
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = allProducts.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-48 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-black uppercase tracking-[0.4em] text-primary">Premium Selection</span>
            <h1 className="text-6xl font-black text-slate-900 tracking-tighter">The Boutique</h1>
          </div>
          
          <div className="relative group w-full md:w-96">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:border-primary focus:bg-white transition-all font-bold text-slate-900 shadow-sm"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto gap-4 pb-8 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl whitespace-nowrap transition-all duration-500 font-bold uppercase tracking-widest text-[11px] border ${
                activeCategory === cat.id 
                ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-105' 
                : 'bg-white text-slate-500 border-slate-100 hover:border-primary-light hover:bg-slate-50'
              }`}
            >
              {cat.icon && <cat.icon size={16} />}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredProducts.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onReserve={() => handleOpenModal(p)} 
              />
            ))}
          </div>
        ) : (
          <div className="py-40 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <ReservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </div>
  );
};

export default Shop;
