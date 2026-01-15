import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Product, ViewMode } from '../types';

interface Props {
  product: Product | null;
  onBack: () => void;
  onAddToCart: () => void;
}

const ProductDetailScreen: React.FC<Props> = ({ product, onBack, onAddToCart }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('Heatmap');
  const [selectedSize, setSelectedSize] = useState('M');
  const [loading, setLoading] = useState(false);

  if (!product) return null;

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert('Please log in to add items to cart.');
        return;
      }

      const { error } = await supabase
        .from('cart_items')
        .insert({
          user_id: user.id,
          product_id: product.id,
          quantity: 1 // Default quantity
        });

      if (error) throw error;

      onAddToCart(); // Navigate to Outfit Builder
    } catch (error: any) {
      alert('Error adding to cart: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background-off pb-24 relative overflow-y-auto no-scrollbar">
      {/* Hero Image / Viewer */}
      <div className="relative w-full h-[55vh] bg-slate-100">
        <div
          className="absolute inset-0 w-full h-full bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url('${product.image}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>
        </div>

        <div className="absolute top-0 left-0 w-full flex items-center justify-between p-4 pt-12 z-20">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <button className="size-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm">
            <span className="material-symbols-outlined">ios_share</span>
          </button>
        </div>

        {viewMode === 'Heatmap' && (
          <div className="absolute top-28 right-4 z-10 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col gap-3 rounded-xl bg-white/90 backdrop-blur-xl p-4 border border-white/60 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="size-3 rounded-full bg-orange-400 shadow-lg ring-2 ring-white"></div>
                <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Tight</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-3 rounded-full bg-lime-400 shadow-lg ring-2 ring-white"></div>
                <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Perfect</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-3 rounded-full bg-sky-400 shadow-lg ring-2 ring-white"></div>
                <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Loose</span>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-6 left-0 w-full px-6 flex justify-center z-20">
          <div className="flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-white/90 backdrop-blur-xl border border-white/50 p-1 shadow-2xl">
            <button
              onClick={() => setViewMode('Standard')}
              className={`flex-1 h-full rounded-full text-xs font-bold transition-all ${viewMode === 'Standard' ? 'bg-slate-900 text-white' : 'text-slate-500'}`}
            >
              Standard
            </button>
            <button
              onClick={() => setViewMode('Heatmap')}
              className={`flex-1 h-full rounded-full text-xs font-bold transition-all ${viewMode === 'Heatmap' ? 'bg-slate-900 text-white' : 'text-slate-500'}`}
            >
              Fit Heatmap
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-6 pt-8 -mt-6 bg-white rounded-t-[2.5rem] relative z-30 shadow-2xl">
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-6"></div>

        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1 leading-tight">{product.name}</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">By {product.brand}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-slate-900">${product.price.toFixed(2)}</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="material-symbols-outlined text-yellow-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-xs font-bold text-slate-900">{product.rating}</span>
              <span className="text-xs font-medium text-slate-400">({product.reviewsCount})</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-4 mb-8">
          <div className="size-10 rounded-full bg-lime-100 flex items-center justify-center text-lime-600">
            <span className="material-symbols-outlined">check_circle</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-slate-900 mb-1">95% Fit Match</h4>
            <p className="text-xs font-medium text-slate-500 leading-relaxed">
              Based on your latest measurements, this size {selectedSize} fits perfectly around the waist and hips.
            </p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-900">Select Size</h3>
            <button className="text-[10px] font-bold text-primary uppercase">Size Guide</button>
          </div>
          <div className="flex gap-3">
            {['XS', 'S', 'M', 'L', 'XL'].map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`size-12 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${selectedSize === size ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-100 text-slate-400'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-sm font-bold text-slate-900 mb-2">Description</h3>
          <p className="text-xs font-medium text-slate-500 leading-loose">
            A premium selection crafted with attention to detail. Designed for comfort and modern style, this piece features high-quality materials and a perfect drape.
          </p>
        </div>
      </div>

      {/* Floating Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-slate-100 z-40 pb-8">
        <div className="max-w-md mx-auto flex gap-3">
          <button className="size-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button
            onClick={handleAddToCart}
            disabled={loading}
            className="flex-1 h-14 bg-primary rounded-2xl text-white font-bold flex items-center justify-between px-8 shadow-xl shadow-primary/30 disabled:opacity-50"
          >
            <span>{loading ? 'Adding...' : 'Add to Cart'}</span>
            <span>${product.price.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailScreen;
