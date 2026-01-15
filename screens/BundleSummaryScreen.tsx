
import React from 'react';

interface Props {
  onBack: () => void;
  onGoToStore: () => void;
}

const BundleSummaryScreen: React.FC<Props> = ({ onBack, onGoToStore }) => {
  return (
    <div className="flex-1 flex flex-col bg-white pb-40 relative overflow-y-auto no-scrollbar min-h-screen">
      <header className="sticky top-0 z-20 flex items-center bg-white/95 backdrop-blur-md px-4 py-4 border-b border-slate-50">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-50 transition-colors">
          <span className="material-symbols-outlined text-slate-800">arrow_back_ios_new</span>
        </button>
        <h2 className="flex-1 text-center font-[950] text-lg pr-10 tracking-tight text-slate-900">Bundle Summary</h2>
      </header>

      <div className="p-4">
        <div className="relative h-[240px] rounded-[2rem] overflow-hidden bg-slate-100 shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80" 
            className="w-full h-full object-cover" 
            alt="Bundle Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
            <span className="w-fit bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-[900] text-white mb-1.5 uppercase tracking-widest">Bundle #8291</span>
            <h1 className="text-2xl font-[950] text-white leading-tight">Casual Street Look</h1>
          </div>
        </div>
      </div>

      <div className="px-6 py-2">
        <h3 className="text-lg font-[950] text-slate-900">Items in this look</h3>
        <p className="text-[10px] text-slate-400 font-[850] mt-0.5 uppercase tracking-wide">3 items selected</p>
      </div>

      <div className="px-6 space-y-3 mt-2">
        {[
          { name: 'Oversized Denim Jacket', brand: 'ZARA', price: '$49.90', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
          { name: 'Premium Cotton Tee', brand: 'H&M', price: '$12.99', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80' },
          { name: 'Canvas High Top', brand: 'CONVERSE', price: '$29.99', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80' }
        ].map(item => (
          <div key={item.name} className="bg-slate-50/50 p-3 rounded-[1.75rem] border border-slate-100 flex gap-4 items-center transition-all duration-300">
            <img src={item.img} className="size-20 rounded-xl object-cover bg-white shadow-sm border border-slate-50" alt={item.name} />
            <div className="flex-1 flex flex-col justify-between py-0.5">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 pr-2">
                  <p className="text-[13px] font-[950] text-slate-900 leading-tight tracking-tight">{item.name}</p>
                  <p className="text-[9px] text-slate-400 font-[900] uppercase mt-0.5 tracking-widest">{item.brand}</p>
                </div>
                <span className="text-[13px] font-[950] text-slate-900">{item.price}</span>
              </div>
              <button 
                onClick={onGoToStore} 
                className="h-8 px-4 bg-primary text-white text-[10px] font-[900] rounded-lg flex items-center justify-center gap-1.5 shadow-md shadow-primary/20 active:scale-95 transition-all w-fit"
              >
                Go to Store
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Total Section - Resized to fit mobile app size better */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100 shadow-[0_-15px_30px_rgba(0,0,0,0.04)] z-30 pb-10">
        <div className="max-w-md mx-auto space-y-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[9px] text-slate-400 font-[950] uppercase tracking-[0.2em]">Total Outfit Cost</p>
              <p className="text-[9px] text-slate-300 font-bold mt-0.5 uppercase tracking-tighter">Excluding shipping</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-[950] text-primary leading-none tracking-tighter">$92.88</p>
            </div>
          </div>
          
          <div className="bg-slate-50/80 p-3.5 rounded-2xl flex gap-3 items-start border border-slate-100">
            <span className="material-symbols-outlined text-slate-400 text-base mt-0.5">info</span>
            <p className="text-[10px] text-slate-500 font-[650] leading-normal">
              You will be redirected to vendor websites to complete your purchase. Secure checkout is handled by partners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundleSummaryScreen;
