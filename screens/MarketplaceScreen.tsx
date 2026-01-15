import React, { useState, useMemo, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants.tsx'; // Keep purely mock for default/fallback

interface Props {
  onSelectProduct: (product: Product) => void;
  onNavigateProfile: () => void;
  userGender?: string;
}

const MarketplaceScreen: React.FC<Props> = ({ onSelectProduct, onNavigateProfile, userGender = 'Female' }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Popularity');
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('Shop');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*');

        if (error) throw error;

        if (data && data.length > 0) {
          // Map snake_case DB columns to camelCase Product interface
          const mappedProducts: Product[] = data.map((item: any) => ({
            id: item.id,
            name: item.name,
            brand: item.brand,
            price: item.price,
            rating: item.rating,
            reviewsCount: item.reviews_count,
            image: item.image,
            category: item.category,
            is3DReady: item.is_3d_ready,
            targetGender: item.target_gender
          }));
          setProducts(mappedProducts);
        } else {
          // Fallback to avoid empty screen during demo if DB is empty
          setProducts(MOCK_PRODUCTS);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setProducts(MOCK_PRODUCTS); // Fallback
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Mock Brand Data
  const brands = [
    { name: 'ZARA', logo: 'Z' },
    { name: 'NIKE', logo: 'N' },
    { name: 'H&M', logo: 'H' },
    { name: 'ADIDAS', logo: 'A' },
    { name: 'UNIQLO', logo: 'U' },
    { name: 'GUCCI', logo: 'G' },
  ];

  const categories = ['All', 'Dresses', 'Outerwear', 'Casual', 'Pants', 'Shoes'];
  const sortOptions = ['Popularity', 'Price: High to Low', 'Price: Low to High', 'Newest'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesGender = product.targetGender === userGender || product.targetGender === 'Unisex';
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      return matchesGender && matchesCategory;
    });

    if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    }

    return result;
  }, [userGender, activeCategory, sortBy, products]);

  return (
    <div className="flex-1 flex flex-col relative bg-white overflow-y-auto no-scrollbar min-h-screen">
      {/* Header Section */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl px-6 pt-12 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-[950] tracking-tight text-slate-900 leading-none font-display">Discover Fashion</h2>
          <div className="flex items-center gap-3">
            <button className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-800 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
            </button>
            <button onClick={onNavigateProfile} className="size-10 rounded-full overflow-hidden border border-slate-100 p-0.5 shadow-sm active:scale-95 transition-all">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcvL6OJRPkbLZQkeuNS_z3xrs_rJFTbf1MSlkFvKSho0Zk7fKd7I0qaMsq4TlBBGAdSAZbECzyYOEfngK4gkd4x_DeVw3PctbcY0feni01ACHO6SFB92VsyfMq6toDHnMeoAcZ1p6JhNAqrWKIEON1zLO6lpTHk-O8lCmOvddXdD2EZcdPHbb3NRJtSQGwXrWGzmR3DFx8W08LYoVmFJiO9bhiAHhLyk1lGaS4wpEFQ20-NPA_zoUB-rAGADt1h2WgPn68eR0b8t4" className="w-full h-full rounded-full object-cover" alt="Profile" />
            </button>
          </div>
        </div>

        <div className="relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
          <input
            className="w-full bg-slate-100 border-none rounded-2xl py-3.5 pl-11 pr-11 text-xs font-bold placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            placeholder="Search brands, styles, outfits..."
          />
        </div>
      </div>

      {/* Brand Section */}
      <div className="py-4 overflow-hidden px-6">
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {brands.map((brand) => (
            <div key={brand.name} className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer">
              <div className="size-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-sm font-[950] text-slate-400 group-hover:border-primary transition-all shadow-sm">
                {brand.logo}
              </div>
              <span className="text-[10px] font-[900] text-slate-400 uppercase tracking-tight">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Section */}
      <div className="px-6 mb-6 flex items-center gap-3">
        <button
          onClick={() => { setActiveCategory('All'); setSortBy('Popularity'); }}
          className={`h-9 px-4 rounded-xl text-[10px] font-[950] uppercase tracking-widest transition-all ${activeCategory === 'All' && sortBy === 'Popularity' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
        >
          All
        </button>

        <div className="relative flex-1">
          <button
            onClick={() => setShowCategoryMenu(!showCategoryMenu)}
            className={`w-full h-9 px-4 rounded-xl border flex items-center justify-between transition-all ${activeCategory !== 'All' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-600'}`}
          >
            <span className="text-[10px] font-[950] uppercase truncate">{activeCategory === 'All' ? 'Category' : activeCategory}</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>

        <div className="relative flex-1">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="w-full h-9 px-4 rounded-xl border border-slate-100 bg-white text-slate-600 flex items-center justify-between transition-all"
          >
            <span className="text-[10px] font-[950] uppercase truncate">{sortBy}</span>
            <span className="material-symbols-outlined text-sm">sort</span>
          </button>
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="px-6 grid grid-cols-2 gap-x-4 gap-y-8 pb-32">
        {loading ? <p className="text-center w-full col-span-2 text-slate-400">Loading Fashion...</p> :
          filteredAndSortedProducts.map(product => (
            <div key={product.id} onClick={() => onSelectProduct(product)} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-50 mb-3 border border-slate-100 shadow-sm">
                {product.is3DReady && (
                  <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-lg flex items-center gap-1 border border-slate-100 shadow-sm">
                    <span className="material-symbols-outlined text-primary text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>view_in_ar</span>
                    <span className="text-[8px] font-[950] text-slate-900 uppercase tracking-tighter">FIT SCAN</span>
                  </div>
                )}
                <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={product.name} />

                {/* Bottom Right Hanger Icon */}
                <div className="absolute bottom-3 right-3 size-9 bg-white/90 backdrop-blur-md text-primary rounded-full shadow-lg flex items-center justify-center border border-slate-200">
                  <span className="material-symbols-outlined text-[18px]">checkroom</span>
                </div>
              </div>
              <div className="px-1 space-y-0.5">
                <div className="flex justify-between items-start">
                  <h4 className="text-[13px] font-[950] text-slate-900 truncate flex-1 tracking-tight leading-tight">{product.name}</h4>
                  <p className="text-[13px] font-[950] text-slate-900 ml-2">${product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-slate-400 font-[900] uppercase tracking-widest">{product.brand}</p>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[10px] font-[950] text-slate-900">{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Standard White Bottom Navigation Bar - Exactly as Image 4 */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-8 py-3 flex justify-between items-center z-[70] safe-area-pb">
        <button onClick={() => setActiveTab('Shop')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'Shop' ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: activeTab === 'Shop' ? "'FILL' 1" : "'FILL' 0" }}>storefront</span>
          <span className="text-[11px] font-[700]">Shop</span>
        </button>

        <button onClick={() => setActiveTab('Fitting')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'Fitting' ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: activeTab === 'Fitting' ? "'FILL' 1" : "'FILL' 0" }}>accessibility_new</span>
          <span className="text-[11px] font-[700]">Fitting</span>
        </button>

        <button onClick={() => setActiveTab('Saved')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'Saved' ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: activeTab === 'Saved' ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
          <span className="text-[11px] font-[700]">Saved</span>
        </button>

        <button onClick={() => { setActiveTab('Profile'); onNavigateProfile(); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'Profile' ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: activeTab === 'Profile' ? "'FILL' 1" : "'FILL' 0" }}>person</span>
          <span className="text-[11px] font-[700]">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default MarketplaceScreen;
