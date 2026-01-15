import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

interface Props {
  onBack: () => void;
  onBuyBundle: () => void;
}

const OutfitBuilderScreen: React.FC<Props> = ({ onBack, onBuyBundle }) => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPrice, setTotalPrice] = useState(0);

  // Fetch cart items from Supabase
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data, error } = await supabase
          .from('cart_items')
          .select(`
            id,
            product_id,
            products (
              name,
              image,
              price
            )
          `)
          .eq('user_id', user.id);

        if (error) throw error;

        if (data) {
          const formattedItems = data.map((item: any) => ({
            id: item.id,
            name: item.products?.name,
            img: item.products?.image,
            price: item.products?.price,
            product_id: item.product_id
          }));
          setCartItems(formattedItems);
          setTotalPrice(formattedItems.reduce((sum, item) => sum + (item.price || 0), 0));
        }
      } catch (err) {
        console.error('Error fetching cart:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-white h-screen overflow-hidden">
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-100 z-20">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-50">
          <span className="material-symbols-outlined text-slate-700">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-extrabold tracking-tight">Outfit Builder</h1>
        <button className="p-2 text-primary">
          <span className="material-symbols-outlined">ios_share</span>
        </button>
      </header>

      <main className="flex flex-1 relative overflow-hidden">
        {/* Left: Avatar Preview */}
        <div className="w-7/12 relative h-full bg-slate-50 border-r border-slate-100">
          <div
            className="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHNxpEGbRKrt5zyBUtq2Cbas0Hy964xasNjg1eMUou7WthSeL00N-r4u6HzfDIOvpJ3NNbF6hmnvBR5LlBVkEMGE3Sd8zTP8JcYaze_70DT1zPuiC70G22_Qeaa8OpE0JOmU229pbF6-xAeQZlVkEjZ1p4e3lyqUspPUXvWLX2zj-TXrozNVxWKWzvLyU_-cFcJBvMUd1BfXV7M28PlT9dze2fppNIHWrC8q25ukoVlbXdVAWMwUQPlp0t34I4soxdMNJwVRJuXuQ')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-transparent to-slate-200/40"></div>
          </div>

          <div className="absolute top-1/4 right-3 z-10 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-primary/20 animate-pulse flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-xs">check</span>
            <span className="text-[10px] font-bold text-primary">Outfit updated</span>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            <button className="size-11 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-700 border border-slate-100">
              <span className="material-symbols-outlined text-lg">undo</span>
            </button>
            <button className="size-11 rounded-full bg-white shadow-xl flex items-center justify-center text-red-500 border border-slate-100">
              <span className="material-symbols-outlined text-lg">delete_outline</span>
            </button>
          </div>
        </div>

        {/* Right: Closet */}
        <div className="w-5/12 h-full bg-slate-50 flex flex-col p-3 gap-4 overflow-y-auto no-scrollbar">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">My Closet</h3>
            <span className="material-symbols-outlined text-primary text-sm">filter_list</span>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {['Office', 'Casual', 'Party'].map((cat, i) => (
              <button key={cat} className={`px-2 py-1 rounded-md text-[10px] font-bold shrink-0 ${i === 0 ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-white text-slate-400 border border-slate-100'}`}>{cat}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {loading ? <p className="text-[8px] text-slate-400 text-center">Loading closet...</p> :
              cartItems.length === 0 ? <p className="text-[8px] text-slate-400 text-center">Closet empty.</p> :
                cartItems.map(item => (
                  <div key={item.id} className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-grab">
                    <div className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-2 relative">
                      <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
                    </div>
                    <p className="text-[10px] font-bold text-slate-800 truncate">{item.name}</p>
                    <p className="text-[9px] text-slate-400">${item.price}</p>
                  </div>
                ))}
          </div>
        </div>
      </main>

      <footer className="p-4 bg-white border-t border-slate-100 space-y-4 shadow-2xl">
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-indigo-600 text-base">verified_user</span>
            <span className="text-[11px] font-bold text-indigo-900">Smart Bundle Found!</span>
            <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold ml-auto">-15% OFF</span>
          </div>
          <p className="text-[10px] text-indigo-700">Buy this look from ASOS for free shipping & bundle discount.</p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Best Price Found</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-slate-900">${(totalPrice * 0.85).toFixed(2)}</span>
              <span className="text-xs text-slate-400 line-through">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex -space-x-2">
            {[1, 2].map(i => <div key={i} className="size-8 rounded-full border-2 border-white bg-slate-200"></div>)}
            <div className="size-8 rounded-full border-2 border-white bg-slate-800 text-[10px] text-white flex items-center justify-center font-bold">+{cartItems.length > 2 ? cartItems.length - 2 : 0}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pb-4">
          <button className="h-12 rounded-xl border border-slate-200 font-bold text-sm text-slate-700 hover:bg-slate-50">Compare</button>
          <button onClick={onBuyBundle} className="h-12 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/30">Buy Bundle</button>
        </div>
      </footer>
    </div>
  );
};

export default OutfitBuilderScreen;
